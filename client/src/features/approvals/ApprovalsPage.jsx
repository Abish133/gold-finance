import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { ShieldCheck, Check, X, Save, Play, Ban, RefreshCw, Plus, Trash2, Building2, History, Clock3, CircleCheckBig,
  FilePlus2, Unlock, Coins, Wallet, ArrowUpCircle, RefreshCcw, Pencil, Landmark, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { Button, Drawer, Field, Input, Select, Textarea, Spinner, Empty, Badge } from '@/components/ui';
import { useFetch, useLookups } from '@/hooks/useApi';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/lib/api';
import { amount, money, date, n, round2, weight } from '@/lib/format';
import { usePrinter } from '@/features/print/usePrinter';
import { whatsappAfterSave } from '@/lib/whatsapp';
import { INTEREST_TYPES } from '@/features/loans/desk';
import { screenLink } from './draftEdit';

/**
 * Manager approval (Loan → Approvals).
 *  - Manager: every draft of the branch - open it, see all details, correct anything, Approve or Reject.
 *  - Staff: their own drafts - once approved, Complete it here: it is saved exactly as approved and the receipt prints.
 * The drafts come from New Loan, Release, Interest, Part Payment, Top-up, Re-loan, Old Loan, Edit Loan,
 * Pledge to Bank and Bank Accounts when the role "Needs approval" (Settings → Roles & Permissions).
 */

const STATUS = {
  PENDING: ['Waiting for approval', 'gold'], APPROVED: ['Approved - complete it', 'green'], PROCESSING: ['Completing…', 'blue'],
  COMPLETED: ['Completed', 'gray'], REJECTED: ['Rejected', 'red'], CANCELLED: ['Cancelled', 'gray'],
};
const TABS = [
  { key: 'PENDING', label: 'Waiting for approval', status: 'PENDING', icon: Clock3 },
  { key: 'APPROVED', label: 'Approved - to complete', status: 'APPROVED,PROCESSING', icon: CircleCheckBig },
  { key: 'DONE', label: 'History', status: 'COMPLETED,REJECTED,CANCELLED', icon: History },
];

/* ------------------------------------------------------------------ field names in plain words */
const LABELS = {
  principal: 'Loan amount', interest_rate: 'Interest rate %', rate_type: 'Rate is per', interest_type: 'Interest type', doc_charges: 'Document charges',
  advance_interest: 'Advance interest', other_charges: 'Other charges', loan_date: 'Loan date', due_date: 'Settle before (due date)', manual_bill_no: 'Bill book no',
  remarks: 'Remarks', loan_no: 'Old loan no', rate_per_gram: 'Gold rate / g (100%)', silver_rate: 'Silver rate / g (100%)', loan_on: 'Loan on',
  date: 'Date', interest_amount: 'Interest amount', interest_upto: 'Interest paid up to', months_paid: 'Interest months', interest_days: 'Interest days',
  interest_rate_unit: 'Typed rate unit', penal_amount: 'Penal interest', charges: 'Charges', discount: 'Discount', principal_amount: 'Part amount',
  amount: 'Amount', new_principal: 'New loan amount', add_interest: 'Add interest to the new loan', ticket_charge: 'Ticket charge', post_charge: 'Postage',
  unable_to_release: 'Unable to release', old_interest_rate: 'Old loan interest rate', old_interest_rate_unit: 'Old loan rate unit', old_interest_days: 'Old loan interest days',
  old_interest_amount: 'Old loan interest', pledge_no: 'Bank pledge no', pledge_date: 'Pledge date', min_days: 'Minimum days', rate_monthly: 'Rate % a month',
  received_mode: 'Money received in', bank_name: 'Bank name', bank_branch: 'Bank branch', account_name: 'Account name', account_no: 'Account no', ifsc: 'IFSC',
  customer_id_at_bank: 'Customer id at bank', address: 'Address', phone: 'Phone', opened_on: 'Opened on', used_for: 'Used for', is_active: 'Active',
  skipEligibility: 'Allow above eligible', value_manual: 'Value typed by hand',
};
const ENUMS = {
  rate_type: [['YEARLY', '% a year'], ['MONTHLY', '% a month']],
  interest_type: INTEREST_TYPES.map((t) => [t.value, t.label]),
  loan_on: [['GOLD', 'Gold'], ['SILVER', 'Silver'], ['MIX', 'Gold + silver']],
  interest_rate_unit: [['PM', '% a month'], ['PA', '% a year'], ['PD', '% a day'], ['RD', '₹ a day'], ['RM', '₹ a month']],
  old_interest_rate_unit: [['PM', '% a month'], ['PA', '% a year'], ['PD', '% a day'], ['RD', '₹ a day'], ['RM', '₹ a month']],
  received_mode: [['CASH', 'Cash'], ['BANK', 'Bank']],
  used_for: [['PLEDGE', 'Potali (bank loans)'], ['OPERATING', 'Online / card / cheque money'], ['BOTH', 'Both']],
  is_active: [['1', 'Yes'], ['0', 'No']],
};
/* ------------------------------------------------------------------ what kind of request: NEW / EDIT / DELETE / RELEASE … */
const ACTION_TONE = {
  green: 'bg-emerald-600 text-white', amber: 'bg-amber-500 text-navy-900', red: 'bg-rose-600 text-white',
  violet: 'bg-violet-600 text-white', blue: 'bg-sky-600 text-white', navy: 'bg-navy-900 text-white dark:bg-white dark:text-navy-900',
};
/** the request's action from its screen + method: a new record, a change, a delete, or a money entry on a loan */
export const actionOf = (r) => {
  if (r.method === 'DELETE') return ['DELETE', 'red', 'Removes the record'];
  if (r.method === 'PUT') return ['EDIT', 'amber', 'Changes an existing record'];
  return ({
    loan_new: ['NEW LOAN', 'green', 'Gives a new loan'],
    loan_old: ['NEW · OLD LOAN', 'green', 'Enters an old paper loan'],
    loan_release: ['RELEASE', 'violet', 'Closes the loan - jewels go back'],
    loan_renewal: ['RE-LOAN', 'violet', 'Closes the loan and opens a new one'],
    loan_interest: ['RECEIPT', 'blue', 'Money received on a loan'],
    loan_part_payment: ['RECEIPT', 'blue', 'Money received on a loan'],
    loan_topup: ['TOP-UP', 'navy', 'Extra money paid out on a loan'],
    bank_pledge: ['NEW', 'green', 'New bank pledge'],
    bank_accounts: ['NEW', 'green', 'New bank account'],
  }[r.screen_key] || ['NEW', 'green', 'New record']);
};
export function ActionTag({ r, className }) {
  const [label, tone, hint] = actionOf(r);
  return <span title={hint} className={clsx('inline-flex shrink-0 items-center rounded-sm px-1.5 py-px text-[10.5px] font-extrabold tracking-wider whitespace-nowrap', ACTION_TONE[tone], className)}>{label}</span>;
}

// shown in their own boxes, not as plain fields
const SPECIAL = new Set(['items', 'add_items', 'payments', 'customer_id', 'scheme_id', 'loan_ids', 'bank_account_id', 'received_bank_account_id',
  'item_photo', 'customer_photo', 'released_by_other', 'approval', 'approval_request_id', 'rate_basis']);
const PAY_MODES = [['CASH', 'Cash'], ['UPI', 'UPI'], ['BANK', 'Bank / NEFT'], ['CARD', 'Card'], ['CHEQUE', 'Cheque']];
const label = (k) => LABELS[k] || k.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());
const isDateKey = (k, v) => /(_date|^date|_upto|opened_on)$/.test(k) || (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v));
const show = (v) => (v === null || v === undefined || v === '' ? '-' : typeof v === 'boolean' ? (v ? 'Yes' : 'No') : typeof v === 'object' ? JSON.stringify(v) : String(v));
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

/** what the payment lines must add up to, where the screen knows it (release / re-loan: worked out on saving) */
const expectedPay = (screen, b) => ({
  loan_new: n(b.principal) - n(b.doc_charges) - n(b.advance_interest) - n(b.other_charges),
  loan_interest: n(b.interest_amount) + n(b.penal_amount) + n(b.charges) - n(b.discount),
  loan_part_payment: n(b.principal_amount) + n(b.interest_amount) - n(b.discount),
  loan_topup: n(b.amount) - n(b.interest_amount) - n(b.charges),
}[screen]);

/* ------------------------------------------------------------------ complete an approved entry (+ print like the screen does) */
function useComplete() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const { printLoan, printTxn, printerUi } = usePrinter();
  const { data: settings } = useFetch('/admin/settings');
  const [busy, setBusy] = useState(null);
  const complete = async (r) => {
    setBusy(r.id);
    try {
      const body = { approval_request_id: r.id };
      const res = r.method === 'POST' ? await api.post(r.api_path, body) : r.method === 'PUT' ? await api.put(r.api_path, body) : await api.del(r.api_path, { params: body });
      const d = res?.data;
      const full = d?.transaction ? d.loan : d?.loan ? d : null;   // { transaction, loan: full } or full
      const last = d?.transaction ? full?.transactions?.filter((t) => !t.is_void).at(-1) : null;
      toast.success(`Completed · ${r.title}`, {
        duration: 8000,
        action: full?.loan?.id ? { label: 'Open loan', onClick: () => navigate(`/loans/counter?loan=${full.loan.id}`) } : undefined,
      });
      // print + WhatsApp the way each screen does after saving
      if (['loan_new', 'loan_old', 'loan_renewal'].includes(r.screen_key) && full) {
        if (settings?.PRINT_AFTER_LOAN !== '0') printLoan(full);
        if (r.screen_key === 'loan_new') whatsappAfterSave(settings, 'LOAN', full);
      } else if (last && full) {
        const flag = { loan_release: 'PRINT_AFTER_RELEASE', loan_topup: 'PRINT_AFTER_TOPUP' }[r.screen_key] || 'PRINT_PART_RECEIPT';
        if (settings?.[flag] !== '0') printTxn(full, last);
        const wa = { loan_release: 'RELEASE', loan_part_payment: 'PART', loan_interest: 'INTEREST' }[r.screen_key];
        if (wa) whatsappAfterSave(settings, wa, full, last);
      }
      ['/approvals', '/approvals/count', '/loans', '/dashboard', '/dashboard/status', '/loans/next-number', '/bank/pledges', '/masters/bank-accounts', '/masters/lookups']
        .forEach((k) => qc.invalidateQueries({ queryKey: [k] }));
      return true;
    } catch (e) {
      toast.error(e.message);
      qc.invalidateQueries({ queryKey: ['/approvals'] });
      return false;
    } finally { setBusy(null); }
  };
  return { complete, busy, printerUi };
}

/* ------------------------------------------------------------------ the list */
export default function ApprovalsPage() {
  const { user, branch, setBranch } = useAuth();
  const [tab, setTab] = useState('PENDING');
  const [mine, setMine] = useState(false);
  const [openId, setOpenId] = useState(null);
  const { data: cnt } = useFetch('/approvals/count', undefined, { refetchInterval: 30_000 });
  const canApprove = !!cnt?.canApprove;
  const t = TABS.find((x) => x.key === tab);
  const list = useFetch('/approvals', { status: t.status, mine: mine ? 1 : undefined }, { refetchInterval: 30_000 });
  const rows = list.data || [];
  const { complete, busy, printerUi } = useComplete();
  const wrongBranch = (r) => r.branch_id && String(branch) !== String(r.branch_id);
  const badge = { PENDING: canApprove ? cnt?.waiting : cnt?.myPending, APPROVED: cnt?.ready };

  return (
    <div className="desk fit-screen animate-rise flex flex-col gap-2 xl:min-h-0 xl:flex-1">
      <section className="navy-gradient flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1.5 rounded-md px-4 py-2 text-white">
        <div className="flex min-w-0 flex-1 items-baseline gap-3">
          <h1 className="flex items-center gap-2 text-lg font-bold whitespace-nowrap"><ShieldCheck className="size-5" />Approvals</h1>
          <p className="hidden truncate text-[12px] text-white/60 lg:block">
            {canApprove ? 'Check each entry, correct it if needed, then approve or reject' : 'Your entries waiting for a manager - complete them here once approved'}
          </p>
        </div>
        {canApprove && (
          <label className="flex items-center gap-1.5 text-[12px] text-white/80"><input type="checkbox" className="accent-emerald-500" checked={mine} onChange={(e) => setMine(e.target.checked)} />Only my requests</label>
        )}
        <Button size="sm" variant="outline" className="!border-white/30 !bg-transparent !text-white hover:!bg-white/10" icon={RefreshCw} onClick={() => list.refetch()}>Refresh</Button>
      </section>

      <div className="flex shrink-0 flex-wrap gap-1.5">
        {TABS.map((x) => (
          <button key={x.key} type="button" onClick={() => setTab(x.key)}
            className={clsx('flex h-9 items-center gap-2 rounded-md border px-3 text-[13px] font-semibold transition',
              tab === x.key ? 'border-navy-900 bg-navy-900 text-white dark:border-white dark:bg-white dark:text-navy-900' : 'border-ink-200 bg-white text-ink-700 hover:bg-ink-50 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-200')}>
            <x.icon className="size-4" />{x.label}
            {badge[x.key] > 0 && <span className={clsx('grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-bold', x.key === 'PENDING' ? 'bg-amber-500 text-white' : 'bg-emerald-600 text-white')}>{badge[x.key]}</span>}
          </button>
        ))}
      </div>

      <div className="min-h-0 flex-1 overflow-auto">
        {list.isLoading ? <Spinner /> : list.isError ? <LoadError error={list.error} onRetry={() => list.refetch()} /> : !rows.length ? <EmptyFor tab={tab} canApprove={canApprove} /> : (
          <SectionedList rows={rows} userId={user.id} canApprove={canApprove} onOpen={setOpenId} complete={complete} busy={busy} wrongBranch={wrongBranch} setBranch={setBranch} />
        )}
      </div>
      <ReviewDrawer id={openId} onClose={() => setOpenId(null)} canApproveRole={canApprove} complete={complete} busy={busy} wrongBranch={wrongBranch} setBranch={setBranch} />
      {printerUi}
    </div>
  );
}

/** the list could not load (e.g. database not updated): say why instead of an empty list */
const LoadError = ({ error, onRetry }) => (
  <div role="alert" className="flex flex-col items-center gap-2 rounded-md border border-rose-200 bg-rose-50 p-6 text-center text-[13px] text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
    <b>Approvals could not be loaded</b>
    <span>{error?.message || 'Something went wrong'}</span>
    <Button size="sm" variant="outline" icon={RefreshCw} onClick={onRetry}>Try again</Button>
  </div>
);

const EmptyFor = ({ tab, canApprove }) => (
  <Empty icon={ShieldCheck} title={tab === 'PENDING' ? 'Nothing waiting' : tab === 'APPROVED' ? 'Nothing to complete' : 'No history yet'}
    message={tab === 'PENDING' ? (canApprove ? 'No entry is waiting for your approval.' : 'None of your entries is waiting for a manager.') : tab === 'APPROVED' ? 'Approved entries appear here until they are completed.' : 'Completed, rejected and cancelled requests appear here.'} />
);

/* ------------------------------------------------------------------ requests grouped by section (New Loan, Release, Interest …) */
/** the sections in menu order, each with its own icon and colour */
export const SECTIONS = [
  { key: 'loan_new', label: 'New Loan', icon: FilePlus2, tone: 'text-emerald-600' },
  { key: 'loan_release', label: 'Release', icon: Unlock, tone: 'text-emerald-700' },
  { key: 'loan_interest', label: 'Interest Receipt', icon: Coins, tone: 'text-gold-600' },
  { key: 'loan_part_payment', label: 'Part Payment', icon: Wallet, tone: 'text-gold-700' },
  { key: 'loan_topup', label: 'Top-up Loan', icon: ArrowUpCircle, tone: 'text-violet-600' },
  { key: 'loan_renewal', label: 'Re-loan', icon: RefreshCcw, tone: 'text-sky-600' },
  { key: 'loan_old', label: 'Old Loan Entry', icon: History, tone: 'text-gold-600' },
  { key: 'loan_edit', label: 'Edit Loan Record', icon: Pencil, tone: 'text-navy-600' },
  { key: 'bank_pledge', label: 'Pledge to Bank', icon: Landmark, tone: 'text-violet-700' },
  { key: 'bank_accounts', label: 'Bank Accounts', icon: Building2, tone: 'text-teal-600' },
];

/**
 * One block per section with its count and total amount; a chip row on top filters to one section.
 * Used by the Approvals screen and the dashboard's Approvals button.
 */
export function SectionedList({ rows, userId, canApprove, onOpen, complete, busy, wrongBranch, setBranch, compact = false }) {
  const [only, setOnly] = useState('');
  const groups = SECTIONS.map((s) => ({ ...s, rows: rows.filter((r) => r.screen_key === s.key) }))
    .concat([{ key: '_other', label: 'Other', icon: ShieldCheck, tone: 'text-ink-500', rows: rows.filter((r) => !SECTIONS.some((s) => s.key === r.screen_key)) }])
    .filter((g) => g.rows.length);
  useEffect(() => { if (only && !groups.some((g) => g.key === only)) setOnly(''); }, [rows]); // eslint-disable-line react-hooks/exhaustive-deps
  const shown = only ? groups.filter((g) => g.key === only) : groups;
  const chip = (key, label, count, Icon, tone) => (
    <button key={key} type="button" onClick={() => setOnly(key)}
      className={clsx('flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-[12px] font-semibold transition',
        only === key ? 'border-navy-900 bg-navy-900 text-white dark:border-white dark:bg-white dark:text-navy-900' : 'border-ink-200 bg-white text-ink-700 hover:bg-ink-50 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-200')}>
      {Icon && <Icon className={clsx('size-3.5', only !== key && tone)} />}{label}
      <span className={clsx('num grid h-4.5 min-w-4.5 place-items-center rounded-full px-1 text-[10px] font-bold', only === key ? 'bg-white/20' : 'bg-ink-100 dark:bg-ink-800')}>{count}</span>
    </button>
  );

  return (
    <div className="space-y-2">
      {groups.length > 1 && (
        <div className="flex flex-wrap gap-1.5">
          {chip('', 'All sections', rows.length, null)}
          {groups.map((g) => chip(g.key, g.label, g.rows.length, g.icon, g.tone))}
        </div>
      )}
      {shown.map((g) => {
        const total = g.rows.reduce((s, r) => s + n(r.amount), 0);
        return (
          <section key={g.key} className="overflow-hidden rounded-md border border-ink-200 bg-white dark:border-ink-800 dark:bg-ink-900">
            <header className="flex items-center gap-2 border-b border-ink-200 bg-ink-50 px-3 py-1.5 dark:border-ink-800 dark:bg-ink-800/60">
              <g.icon className={clsx('size-4', g.tone)} />
              <h3 className="text-[12px] font-bold tracking-wider text-navy-900 uppercase dark:text-white">{g.label}</h3>
              <span className="num rounded-sm bg-white px-1.5 text-[11px] font-bold text-ink-600 ring-1 ring-ink-200 dark:bg-ink-900 dark:text-ink-300 dark:ring-ink-700">{g.rows.length}</span>
              <span className="flex-1" />
              {total > 0 && <span className="num text-[12px] text-ink-500">Total <b className="text-navy-900 dark:text-white">{money(total)}</b></span>}
            </header>
            <div className="divide-y divide-ink-100 dark:divide-ink-800">
              {g.rows.map((r) => {
                const own = r.requested_by === userId;
                const canComplete = r.status === 'APPROVED' && (own || canApprove);
                return (
                  <div key={r.id} role="button" tabIndex={0} onClick={() => onOpen(r.id)} onKeyDown={(e) => e.key === 'Enter' && onOpen(r.id)}
                    className="flex cursor-pointer flex-wrap items-center gap-x-3 gap-y-1 px-3 py-1.5 text-[13px] hover:bg-ink-50 dark:hover:bg-ink-800/50">
                    <span className="num w-10 shrink-0 font-semibold text-ink-400">#{r.id}</span>
                    <div className="min-w-0 flex-1">
                      <p className="flex min-w-0 items-center gap-2"><ActionTag r={r} /><span className="truncate font-semibold text-navy-900 dark:text-white">{r.title}</span></p>
                      <p className="truncate text-[11px] text-ink-500">
                        {[`${r.requested_by_name} · ${dayjs(r.requested_at).format('DD/MM hh:mm A')}`, !compact && r.branch_name, r.edited ? 'changed by manager' : '',
                          r.decided_by_name ? `${r.status === 'REJECTED' ? 'rejected' : 'approved'} by ${r.decided_by_name}` : '', r.decision_note ? `Note: ${r.decision_note}` : '',
                          r.last_error ? `Last try failed: ${r.last_error}` : ''].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                    <span className="num w-28 shrink-0 text-right font-semibold">{r.amount ? money(r.amount) : ''}</span>
                    <span className="w-40 shrink-0"><Badge tone={STATUS[r.status]?.[1]}>{STATUS[r.status]?.[0] || r.status}</Badge></span>
                    <span className="shrink-0 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      {canComplete && (wrongBranch(r)
                        ? <Button size="sm" variant="outline" icon={Building2} onClick={() => setBranch(r.branch_id)}>Switch to {r.branch_name}</Button>
                        : <Button size="sm" variant="gold" icon={Play} loading={busy === r.id} onClick={() => complete(r)}>Complete</Button>)}
                      {!canComplete && <Button size="sm" variant="outline" onClick={() => onOpen(r.id)}>{r.status === 'PENDING' && canApprove && !own ? 'Review' : 'Open'}</Button>}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ dashboard: one button -> every approval, section wise */
/** Count for the dashboard button: waiting for me (manager) + my approved entries ready to complete. */
export const useApprovalCount = (enabled = true) => useFetch(enabled ? '/approvals/count' : null, undefined, { refetchInterval: 30_000 });

export function ApprovalsDrawer({ open, onClose }) {
  const navigate = useNavigate();
  const { user, branch, setBranch } = useAuth();
  const [tab, setTab] = useState('PENDING');
  const [openId, setOpenId] = useState(null);
  const { data: cnt } = useApprovalCount(open);
  const canApprove = !!cnt?.canApprove;
  const t = TABS.find((x) => x.key === tab);
  const list = useFetch(open ? '/approvals' : null, { status: t.status }, { refetchInterval: 30_000 });
  const rows = list.data || [];
  const { complete, busy, printerUi } = useComplete();
  const wrongBranch = (r) => r.branch_id && String(branch) !== String(r.branch_id);
  const badge = { PENDING: canApprove ? cnt?.waiting : cnt?.myPending, APPROVED: cnt?.ready };
  return (
    <>
      <Drawer open={open} onClose={onClose} size="xl" icon={ShieldCheck} title="Approvals"
        subtitle={canApprove ? 'Every entry waiting for approval, section wise' : 'Your entries waiting for a manager, section wise'}
        footer={<div className="flex w-full items-center gap-2"><span className="flex-1 text-[12px] text-ink-500">Click an entry to see all its details.</span><Button variant="outline" onClick={() => { onClose(); navigate('/approvals'); }}>Open Approvals screen</Button></div>}>
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {TABS.map((x) => (
              <button key={x.key} type="button" onClick={() => setTab(x.key)}
                className={clsx('flex h-9 items-center gap-2 rounded-md border px-3 text-[13px] font-semibold transition',
                  tab === x.key ? 'border-navy-900 bg-navy-900 text-white dark:border-white dark:bg-white dark:text-navy-900' : 'border-ink-200 bg-white text-ink-700 hover:bg-ink-50 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-200')}>
                <x.icon className="size-4" />{x.label}
                {badge[x.key] > 0 && <span className={clsx('grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-bold text-white', x.key === 'PENDING' ? 'bg-amber-500' : 'bg-emerald-600')}>{badge[x.key]}</span>}
              </button>
            ))}
          </div>
          {list.isLoading ? <Spinner /> : list.isError ? <LoadError error={list.error} onRetry={() => list.refetch()} /> : !rows.length ? <EmptyFor tab={tab} canApprove={canApprove} /> : (
            <SectionedList rows={rows} userId={user.id} canApprove={canApprove} onOpen={setOpenId} complete={complete} busy={busy} wrongBranch={wrongBranch} setBranch={setBranch} compact />
          )}
        </div>
      </Drawer>
      <ReviewDrawer id={openId} onClose={() => setOpenId(null)} canApproveRole={canApprove} complete={complete} busy={busy} wrongBranch={wrongBranch} setBranch={setBranch} />
      {printerUi}
    </>
  );
}

/* ------------------------------------------------------------------ review / edit one request */
function ReviewDrawer({ id, onClose, canApproveRole, complete, busy, wrongBranch, setBranch }) {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: r, isLoading, isError, error, refetch } = useFetch(id ? `/approvals/${id}` : null);
  const { data: lk } = useLookups();
  const [body, setBody] = useState(null);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(null);
  useEffect(() => { if (r) { setBody(r.body); setNote(''); } }, [r?.id, r?.status]); // eslint-disable-line react-hooks/exhaustive-deps

  const editable = !!r?.canDecide && ['PENDING', 'APPROVED'].includes(r?.status);
  const dirty = r && body && !same(body, r.body);
  const own = r?.requested_by === user.id;
  const refresh = () => { ['/approvals', '/approvals/count'].forEach((k) => qc.invalidateQueries({ queryKey: [k] })); refetch(); };
  const act = async (what, fn) => {
    setSaving(what);
    try { await fn(); refresh(); return true; } catch (e) { toast.error(e.message); return false; } finally { setSaving(null); }
  };
  const approve = () => act('approve', async () => { await api.post(`/approvals/${r.id}/approve`, { body: dirty ? body : undefined, note }); toast.success(`Approved #${r.id} - ${r.requested_by_name} can complete it now`); onClose(); });
  const reject = () => { if (!note.trim()) return toast.error('Write why it is rejected (note box)'); return act('reject', async () => { await api.post(`/approvals/${r.id}/reject`, { note }); toast.success(`Rejected #${r.id}`); onClose(); }); };
  const saveEdit = () => act('save', async () => { await api.put(`/approvals/${r.id}`, { body }); toast.success('Changes saved'); });
  const cancel = () => act('cancel', async () => { await api.post(`/approvals/${r.id}/cancel`); toast.success(`Request #${r.id} cancelled`); onClose(); });
  const doComplete = async () => { if (await complete(r)) onClose(); else refetch(); };

  const footer = r && (
    <div className="flex w-full flex-wrap items-center gap-2">
      {own && ['PENDING', 'APPROVED'].includes(r.status) && <Button variant="soft-danger" icon={Ban} loading={saving === 'cancel'} onClick={cancel}>Cancel request</Button>}
      <span className="flex-1" />
      {editable && <Button variant="soft-danger" icon={X} loading={saving === 'reject'} onClick={reject}>Reject</Button>}
      {/* correct it in the screen it was made on - same boxes and calculations; Save there approves it with the changes */}
      {editable && !dirty && screenLink(r) && (
        <Button variant="outline" icon={ExternalLink} onClick={() => { const to = screenLink(r); if (wrongBranch(r)) setBranch(r.branch_id); onClose(); navigate(to); }}
          title="Opens the entry screen filled with this request. Save there = approve with your changes.">Open in screen</Button>
      )}
      {editable && dirty && <Button variant="outline" icon={Save} loading={saving === 'save'} onClick={saveEdit}>Save changes</Button>}
      {editable && r.status === 'PENDING' && <Button variant="gold" icon={Check} loading={saving === 'approve'} onClick={approve}>{dirty ? 'Save & approve' : 'Approve'}</Button>}
      {/* the person who asked (or any manager) completes it - after the manager's changes are saved */}
      {r.status === 'APPROVED' && (own || canApproveRole) && !dirty && (wrongBranch(r)
        ? <Button variant="outline" icon={Building2} onClick={() => setBranch(r.branch_id)}>Switch to {r.branch_name} to complete</Button>
        : <Button variant="gold" icon={Play} loading={busy === r.id} onClick={doComplete}>Complete &amp; print</Button>)}
    </div>
  );

  return (
    <Drawer open={!!id} onClose={onClose} size="xl" icon={ShieldCheck} title={r ? `#${r.id} · ${r.screen_label}` : 'Approval request'}
      subtitle={r ? `${r.requested_by_name} · ${dayjs(r.requested_at).format('DD/MM/YYYY hh:mm A')}${r.branch_name ? ` · ${r.branch_name}` : ''}` : undefined} footer={footer}>
      {isError ? <LoadError error={error} onRetry={() => refetch()} /> : isLoading || !r || !body ? <Spinner /> : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={STATUS[r.status]?.[1]}>{STATUS[r.status]?.[0]}</Badge>
            <ActionTag r={r} className="!px-2 !py-0.5 !text-[12px]" />
            <b className="text-[15px] text-navy-900 dark:text-white">{r.title}</b>
            <span className="text-[12px] text-ink-500">{actionOf(r)[2]}</span>
            {r.edited ? <Badge tone="gold">Changed by manager</Badge> : null}
            {r.decided_by_name && <span className="text-[12px] text-ink-500">{r.status === 'REJECTED' ? 'Rejected' : 'Approved'} by {r.decided_by_name} · {dayjs(r.decided_at).format('DD/MM hh:mm A')}</span>}
          </div>
          {r.decision_note && <p className="rounded-md bg-ink-50 px-3 py-2 text-[13px] dark:bg-ink-800">Note: {r.decision_note}</p>}
          {r.last_error && <p className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-[13px] text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">The last try to complete failed: <b>{r.last_error}</b>{r.canDecide ? ' - correct it below and save, then complete again.' : ' - ask the manager to correct it.'}</p>}
          {r.status === 'COMPLETED' && r.result && <p className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-[13px] text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">Completed by {r.completed_by_name} · {dayjs(r.completed_at).format('DD/MM/YYYY hh:mm A')}{r.result.bill_no ? ` · Loan ${r.result.bill_no}` : ''}</p>}
          {editable && <p className="text-[12px] text-ink-500">Correct small things in the boxes below, or press <b>Open in screen</b> to correct it in the screen it was made on (same calculations; Save there approves it). It is saved exactly as approved - the counter cannot change it after this.</p>}

          <ChangeView r={r} body={body} lk={lk} />
          <Context r={r} body={body} lk={lk} />
          <BodyEditor screen={r.screen_key} body={body} original={r.original_body} onChange={setBody} readOnly={!editable} lk={lk} context={r.context} />

          {editable && (
            <Field label="Note to the counter (needed to reject)"><Textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Interest corrected to 2 months / Wrong weight, check again" /></Field>
          )}
        </div>
      )}
    </Drawer>
  );
}

/* ------------------------------------------------------------------ EDIT / DELETE: what the record is now and what it becomes */
const itemsText = (list = []) => list.map((i) => `${i.item_name} ${weight(i.net_wt)} g${n(i.pcs) > 1 ? ` x${i.pcs}` : ''}`).join(', ') || '-';
const sumNet = (list = []) => list.reduce((s, i) => s + n(i.net_wt), 0);

function ChangeView({ r, body, lk }) {
  const c = r.context || {};
  let rows = [];   // [label, now, after]
  if (r.screen_key === 'loan_edit' && c.loan) {
    const l = c.loan.loan;
    const type = (t) => INTEREST_TYPES.find((x) => x.value === t)?.label || t || '-';
    rows = [
      ['Customer', l.customer_name, body.customer_id && Number(body.customer_id) !== l.customer_id ? c.customer?.name || `#${body.customer_id}` : undefined],
      ['Loan date', date(l.loan_date), 'loan_date' in body ? date(body.loan_date) : undefined],
      ['Bill book no', l.manual_bill_no || '-', 'manual_bill_no' in body ? body.manual_bill_no || '-' : undefined],
      ['Loan amount', money(l.principal), body.principal != null ? money(body.principal) : undefined],
      ['Interest rate', `${n(l.interest_rate)}%`, body.interest_rate != null ? `${n(body.interest_rate)}%` : undefined],
      ['Interest type', type(l.interest_type), body.interest_type ? type(body.interest_type) : undefined],
      ['Settle before', date(l.due_date), 'due_date' in body ? date(body.due_date) : undefined],
      ['Remarks', l.remarks || '-', 'remarks' in body ? body.remarks || '-' : undefined],
      ['Jewels', `${(c.loan.items || []).length} · net ${weight(sumNet(c.loan.items))} g`, Array.isArray(body.items) ? `${body.items.length} · net ${weight(sumNet(body.items))} g` : undefined],
      ['Jewel list', itemsText(c.loan.items), Array.isArray(body.items) ? itemsText(body.items) : undefined],
    ];
  } else if (r.screen_key === 'bank_accounts' && c.bankAccount) {
    const b = c.bankAccount;
    const used = (v) => ENUMS.used_for.find(([k]) => k === v)?.[1] || v || '-';
    rows = [['Bank name', b.bank_name], ['Bank branch', b.bank_branch], ['Account name', b.account_name], ['Account no', b.account_no], ['IFSC', b.ifsc], ['Customer id at bank', b.customer_id_at_bank],
      ['Phone', b.phone], ['Address', b.address], ['Opened on', b.opened_on && date(b.opened_on)], ['Used for', used(b.used_for)], ['Active', b.is_active ? 'Yes' : 'No']]
      .map(([k, now]) => {
        const key = { 'Bank name': 'bank_name', 'Bank branch': 'bank_branch', 'Account name': 'account_name', 'Account no': 'account_no', IFSC: 'ifsc', 'Customer id at bank': 'customer_id_at_bank', Phone: 'phone', Address: 'address', 'Opened on': 'opened_on', 'Used for': 'used_for', Active: 'is_active' }[k];
        const after = r.method === 'PUT' && key in body ? (key === 'used_for' ? used(body[key]) : key === 'is_active' ? (Number(body[key]) ? 'Yes' : 'No') : key === 'opened_on' ? (body[key] ? date(body[key]) : '-') : body[key] || '-') : undefined;
        return [k, now || '-', after];
      });
  }
  if (!rows.length) return null;
  const isDelete = r.method === 'DELETE';
  const changed = rows.filter(([, now, after]) => after !== undefined && String(after) !== String(now));
  return (
    <div className={clsx('overflow-hidden rounded-md border-2', isDelete ? 'border-rose-300 dark:border-rose-800' : 'border-amber-300 dark:border-amber-800')}>
      <p className={clsx('flex items-center gap-2 px-2.5 py-1.5 text-[12px] font-bold', isDelete ? 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200' : 'bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200')}>
        {isDelete ? 'This record will be DELETED' : changed.length ? `${changed.length} change${changed.length > 1 ? 's' : ''} asked - now → after approval` : 'No change from the saved record'}
      </p>
      <table className="w-full text-[12.5px]">
        <thead className="bg-ink-50 text-[10px] tracking-wider text-ink-500 uppercase dark:bg-ink-800"><tr><th className="w-40 px-2.5 py-1 text-left">Field</th><th className="px-2.5 text-left">{isDelete ? 'Record' : 'Now'}</th>{!isDelete && <th className="px-2.5 text-left">After approval</th>}</tr></thead>
        <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
          {rows.map(([k, now, after]) => {
            const ch = !isDelete && after !== undefined && String(after) !== String(now);
            return (
              <tr key={k} className={ch ? 'bg-amber-50/70 dark:bg-amber-950/20' : ''}>
                <td className="px-2.5 py-1 text-ink-500">{k}</td>
                <td className={clsx('px-2.5', ch && 'text-ink-400 line-through')}>{now}</td>
                {!isDelete && <td className={clsx('px-2.5', ch ? 'font-bold text-navy-900 dark:text-white' : 'text-ink-400')}>{ch ? after : 'same'}</td>}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------ who / what the entry is about */
function Context({ r, body, lk }) {
  const c = r.context || {};
  const box = 'rounded-md border border-ink-200 p-2.5 text-[13px] dark:border-ink-800';
  const kv = (k, v) => <div key={k} className="flex justify-between gap-3 py-0.5"><span className="text-ink-500">{k}</span><b className="text-right">{v ?? '-'}</b></div>;
  const full = c.loan;
  return (
    <div className="grid gap-2 md:grid-cols-2">
      {full && (
        <div className={box}>
          <p className="label mb-1">Loan</p>
          {kv('Loan no', `${full.loan.bill_no}${full.loan.manual_bill_no ? ` · Bill book ${full.loan.manual_bill_no}` : ''}`)}
          {kv('Customer', `${full.loan.customer_name}${full.loan.customer_phone ? ` · ${full.loan.customer_phone}` : ''}`)}
          {kv('Loan date', date(full.loan.loan_date))}
          {kv('Loan amount', money(full.loan.principal))}
          {kv('Outstanding now', money(full.calc?.principalOutstanding))}
          {kv('Rate', `${n(full.loan.interest_rate)}% ${full.loan.rate_type === 'MONTHLY' ? 'a month' : 'a year'}`)}
          {kv('Interest due today', money(full.calc?.interestDue))}
          {kv('Status', `${full.loan.status}${full.loan.bank_pledge_id ? ' · at bank' : ''}`)}
          {kv('Items', `${full.items?.length || 0} · net ${weight(full.loan.net_wt)} g`)}
        </div>
      )}
      {c.customer && (
        <div className={box}>
          <p className="label mb-1">Customer</p>
          {kv('Name', `${c.customer.name}${c.customer.relation_name ? ` (${c.customer.relation_type || ''} ${c.customer.relation_name})` : ''}`)}
          {kv('A/c no', c.customer.customer_no)}
          {kv('Phone', c.customer.phone)}
          {kv('Area', [c.customer.area, c.customer.city].filter(Boolean).join(', '))}
          {c.customer.status === 'BLOCKED' && <p className="mt-1 font-bold text-rose-600">Customer is BLOCKED</p>}
        </div>
      )}
      {(body.scheme_id !== undefined || c.scheme) && ['loan_new', 'loan_old', 'loan_renewal'].includes(r.screen_key) && (
        <div className={box}>
          <p className="label mb-1">Scheme</p>
          {kv('Scheme', c.scheme ? `${c.scheme.code} · ${c.scheme.name}` : (lk?.schemes || []).find((s) => String(s.id) === String(body.scheme_id))?.name || 'No scheme (default)')}
        </div>
      )}
      {c.loans && (
        <div className={clsx(box, 'md:col-span-2')}>
          <p className="label mb-1">Loans to pledge ({c.loans.length})</p>
          <table className="w-full text-[12px]"><tbody className="divide-y divide-ink-100 dark:divide-ink-800">
            {c.loans.map((l) => <tr key={l.id}><td className="py-0.5 font-semibold">{l.bill_no}</td><td>{l.customer}</td><td>{date(l.loan_date)}</td><td className="num text-right">{weight(l.net_wt)} g</td><td className="num text-right">{money(l.current_principal)}</td></tr>)}
          </tbody></table>
        </div>
      )}
      {(body.item_photo || body.customer_photo) && (
        <div className={box}>
          <p className="label mb-1">Photos</p>
          <div className="flex gap-2">{[body.item_photo, body.customer_photo].filter(Boolean).map((p) => <a key={p} href={p} target="_blank" rel="noreferrer"><img src={p} alt="" className="h-24 rounded border border-ink-200 object-contain" /></a>)}</div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ every value of the entry, editable by the manager */
function BodyEditor({ screen, body, original, onChange, readOnly, lk, context }) {
  const set = (k, v) => onChange({ ...body, [k]: v });
  const scalarKeys = Object.keys(body).filter((k) => !SPECIAL.has(k) && (body[k] === null || typeof body[k] !== 'object'));
  const changed = (k) => original && !same(body[k], original[k]);
  const banks = (lk?.banks || []).map((b) => ({ value: b.id, label: `${b.bank_name} ${b.account_no || ''}`.trim() }));
  // keep the type the screen sent (number stays number)
  const coerce = (k, raw) => {
    const was = original?.[k] ?? body[k];
    if (typeof was === 'number') return raw === '' ? null : Number(raw);
    return raw;
  };

  return (
    <div className="space-y-3">
      <div className="rounded-md border border-ink-200 p-2.5 dark:border-ink-800">
        <p className="label mb-1.5">Details</p>
        <div className="grid gap-x-3 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {scalarKeys.map((k) => {
            const v = body[k];
            const hint = changed(k) ? `was: ${show(original[k])}` : undefined;
            const cls = clsx(changed(k) && '!border-amber-400 !bg-amber-50 dark:!bg-amber-950/30');
            let input;
            if (typeof v === 'boolean' || typeof original?.[k] === 'boolean') {
              input = <Select className={cls} disabled={readOnly} value={v ? '1' : '0'} onChange={(e) => set(k, e.target.value === '1')} options={[{ value: '1', label: 'Yes' }, { value: '0', label: 'No' }]} />;
            } else if (ENUMS[k]) {
              input = <Select className={cls} disabled={readOnly} value={v == null ? '' : String(v)} placeholder="-" onChange={(e) => set(k, e.target.value || null)} options={ENUMS[k].map(([value, l]) => ({ value, label: l }))} />;
            } else if (isDateKey(k, v)) {
              input = <Input className={cls} disabled={readOnly} type="date" value={v ? String(v).slice(0, 10) : ''} onChange={(e) => set(k, e.target.value || null)} />;
            } else {
              const numeric = typeof v === 'number' || typeof original?.[k] === 'number' || (typeof v === 'string' && v !== '' && !Number.isNaN(Number(v)) && !/no$|_no$|phone|pin|ifsc/.test(k));
              input = <Input className={cls} disabled={readOnly} type={numeric ? 'number' : 'text'} step="any" value={v ?? ''} onChange={(e) => set(k, coerce(k, e.target.value))} />;
            }
            return <Field key={k} label={label(k)} hint={hint}>{input}</Field>;
          })}
          {/* scheme / bank: dropdowns */}
          {'scheme_id' in body && (
            <Field label="Scheme" hint={changed('scheme_id') ? 'changed' : undefined}>
              <Select disabled={readOnly} value={body.scheme_id ?? ''} placeholder="No scheme (default)" onChange={(e) => set('scheme_id', e.target.value ? Number(e.target.value) : null)}
                options={(lk?.schemes || []).map((s) => ({ value: s.id, label: `${s.code} · ${s.name}` }))} />
            </Field>
          )}
          {['bank_account_id', 'received_bank_account_id'].filter((k) => k in body).map((k) => (
            <Field key={k} label={k === 'bank_account_id' ? 'Bank' : 'Money received into bank'} hint={changed(k) ? 'changed' : undefined}>
              <Select disabled={readOnly} value={body[k] ?? ''} placeholder="-" onChange={(e) => set(k, e.target.value ? Number(e.target.value) : null)}
                options={banks.length ? banks : (context?.banks || []).map((b) => ({ value: b.id, label: `${b.bank_name} ${b.account_no || ''}`.trim() }))} />
            </Field>
          ))}
        </div>
      </div>

      {['items', 'add_items'].filter((k) => Array.isArray(body[k]) && body[k].length).map((k) => (
        <ItemsEditor key={k} title={k === 'items' ? 'Jewel items' : 'Items added to the new loan'} rows={body[k]} original={original?.[k]} readOnly={readOnly} onChange={(rows) => set(k, rows)} />
      ))}

      {body.released_by_other && typeof body.released_by_other === 'object' && (
        <div className="rounded-md border border-ink-200 p-2.5 dark:border-ink-800">
          <p className="label mb-1.5">Released to another person</p>
          <div className="grid gap-2 sm:grid-cols-3">
            {Object.keys(body.released_by_other).filter((k) => typeof body.released_by_other[k] !== 'object').map((k) => (
              <Field key={k} label={label(k)}><Input disabled={readOnly} value={body.released_by_other[k] ?? ''} onChange={(e) => set('released_by_other', { ...body.released_by_other, [k]: e.target.value })} /></Field>
            ))}
          </div>
        </div>
      )}

      {Array.isArray(body.payments) && (body.payments.length > 0 || !readOnly) && (
        <PaymentsEditor rows={body.payments} expected={expectedPay(screen, body)} readOnly={readOnly} banks={banks} onChange={(rows) => set('payments', rows)} />
      )}
    </div>
  );
}

function ItemsEditor({ title, rows, original, readOnly, onChange }) {
  const setRow = (i, patch) => onChange(rows.map((r, k) => {
    if (k !== i) return r;
    const next = { ...r, ...patch };
    // weights changed: net = gross - less (the server works out the value again)
    if ('gross_wt' in patch || 'stone_wt' in patch) next.net_wt = Math.max(0, Math.round((n(next.gross_wt) - n(next.stone_wt)) * 1000) / 1000);
    return next;
  }));
  const cols = [['item_name', 'Item', 'text'], ['pcs', 'Pcs', 'number'], ['gross_wt', 'Gross', 'number'], ['stone_wt', 'Less', 'number'], ['net_wt', 'Net', 'number'], ['purity', 'Purity', 'number'], ['remarks', 'Remark', 'text']];
  const totals = rows.reduce((s, r) => ({ pcs: s.pcs + n(r.pcs), gross: s.gross + n(r.gross_wt), net: s.net + n(r.net_wt), value: s.value + n(r.value) }), { pcs: 0, gross: 0, net: 0, value: 0 });
  return (
    <div className="overflow-hidden rounded-md border border-ink-200 dark:border-ink-800">
      <p className="label border-b border-ink-200 px-2.5 py-1.5 dark:border-ink-800">{title} ({rows.length})</p>
      <div className="overflow-x-auto">
        <table className="w-full text-[12px]">
          <thead className="bg-ink-50 text-[10px] tracking-wider text-ink-500 uppercase dark:bg-ink-800"><tr>{cols.map(([, l]) => <th key={l} className="px-1.5 py-1 text-left font-semibold">{l}</th>)}<th className="px-1.5 text-right font-semibold">Value</th></tr></thead>
          <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
            {rows.map((r, i) => (
              <tr key={i}>
                {cols.map(([k, , type]) => {
                  const was = original?.[i]?.[k];
                  const ch = original && JSON.stringify(was ?? null) !== JSON.stringify(r[k] ?? null);
                  return (
                    <td key={k} className="px-1 py-0.5">
                      <input disabled={readOnly} type={type} step="any" value={r[k] ?? ''} title={ch ? `was: ${show(was)}` : undefined}
                        onChange={(e) => setRow(i, { [k]: type === 'number' ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value })}
                        className={clsx('h-7 w-full min-w-14 rounded border border-ink-200 bg-white px-1.5 text-[12px] outline-none focus:border-emerald-500 disabled:border-transparent disabled:bg-transparent dark:border-ink-700 dark:bg-ink-950', type === 'number' && 'num text-right', ch && '!border-amber-400 !bg-amber-50 dark:!bg-amber-950/30')} />
                    </td>
                  );
                })}
                <td className="num px-1.5 text-right">{r.value ? amount(r.value) : '-'}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-ink-50 font-bold dark:bg-ink-800"><tr><td className="px-1.5 py-1">Total</td><td className="num px-1.5 text-right">{totals.pcs}</td><td className="num px-1.5 text-right">{weight(totals.gross)}</td><td /><td className="num px-1.5 text-right">{weight(totals.net)}</td><td /><td /><td className="num px-1.5 text-right">{totals.value ? amount(totals.value) : ''}</td></tr></tfoot>
        </table>
      </div>
      {!readOnly && <p className="px-2.5 py-1 text-[11px] text-ink-500">Changing a weight works out the net again; the value is worked out again when the entry is completed.</p>}
    </div>
  );
}

function PaymentsEditor({ rows, expected, readOnly, banks, onChange }) {
  const sum = round2(rows.reduce((s, r) => s + n(r.amount), 0));
  const exp = expected == null ? null : round2(expected);
  const off = exp != null && rows.length > 0 && Math.abs(sum - exp) > 0.009;
  const setRow = (i, patch) => onChange(rows.map((r, k) => (k === i ? { ...r, ...patch } : r)));
  return (
    <div className={clsx('overflow-hidden rounded-md border', off ? 'border-rose-300 dark:border-rose-900' : 'border-ink-200 dark:border-ink-800')}>
      <div className="flex items-center gap-2 border-b border-ink-200 px-2.5 py-1.5 dark:border-ink-800">
        <p className="label flex-1">Payment (how the money is paid / received)</p>
        {!readOnly && <Button size="sm" variant="outline" icon={Plus} onClick={() => onChange([...rows, { mode: 'CASH', amount: exp != null ? Math.max(0, round2(exp - sum)) : 0 }])}>Add line</Button>}
      </div>
      {!rows.length ? <p className="px-2.5 py-2 text-[12px] text-ink-500">No lines - the full amount is taken as cash.</p> : (
        <table className="w-full text-[12px]">
          <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
            {rows.map((r, i) => (
              <tr key={i}>
                <td className="w-36 px-1.5 py-1"><Select className="!h-8 text-[12px]" disabled={readOnly} value={r.mode || 'CASH'} onChange={(e) => setRow(i, { mode: e.target.value })} options={PAY_MODES.map(([value, label]) => ({ value, label }))} /></td>
                <td className="w-32 px-1.5"><Input className="!h-8 text-right text-[12px]" disabled={readOnly} type="number" step="any" value={r.amount ?? ''} onChange={(e) => setRow(i, { amount: e.target.value === '' ? '' : Number(e.target.value) })} /></td>
                <td className="px-1.5">{r.mode && r.mode !== 'CASH' ? <Select className="!h-8 text-[12px]" disabled={readOnly} value={r.bank_account_id ?? ''} placeholder="Bank account" onChange={(e) => setRow(i, { bank_account_id: e.target.value ? Number(e.target.value) : null })} options={banks} /> : null}</td>
                <td className="px-1.5"><Input className="!h-8 text-[12px]" disabled={readOnly} placeholder="Reference / UTR" value={r.reference ?? ''} onChange={(e) => setRow(i, { reference: e.target.value })} /></td>
                <td className="w-8 px-1.5">{!readOnly && <button type="button" onClick={() => onChange(rows.filter((_, k) => k !== i))} aria-label="Remove line"><Trash2 className="size-4 text-rose-500" /></button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className={clsx('flex flex-wrap items-center gap-2 border-t px-2.5 py-1.5 text-[12px]', off ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200' : 'border-ink-200 text-ink-600 dark:border-ink-800')}>
        <span>Lines total <b className="num">{money(sum)}</b></span>
        {exp != null && <span>· should be <b className="num">{money(exp)}</b></span>}
        {off && !readOnly && rows.length === 1 && <Button size="sm" variant="outline" onClick={() => setRow(0, { amount: exp })}>Make it {money(exp)}</Button>}
        {off && <span className="w-full">The lines must add up to the amount, or completing will fail.</span>}
      </div>
    </div>
  );
}
