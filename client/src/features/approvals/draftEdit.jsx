import { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { ShieldCheck, X } from 'lucide-react';
import { useFetch } from '@/hooks/useApi';
import { setApprovalEdit } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

/**
 * Manager correcting a draft in the screen it was made on (Approvals → "Open in screen").
 * The URL carries ?approval=ID (and ?loan=ID for loan screens). The screen fills itself from the draft
 * (each screen's own prefill), and its Save goes to the request (lib/api setApprovalEdit) - approved with the changes.
 *
 *   const draft = useApprovalDraft('loan_release');
 *   useEffect(() => { if (draft.body && l) prefill(draft.body) }, [draft.key, l?.id]);
 *   {draft.banner}
 */

const num = (v) => (v === null || v === undefined || v === '' || Number.isNaN(Number(v)) ? 0 : Number(v));

/**
 * Put a draft's interest back into an interest control (useInterestChoice):
 * none sent = Auto; days -> Days; months -> Months; otherwise the typed Amount; a typed rate goes back with its unit.
 * Re-loan's old-loan rate travels as old_interest_rate / old_interest_rate_unit.
 */
export const fillInterest = (ic, b, { rateKey = 'interest_rate', unitKey = 'interest_rate_unit', amountKey = 'interest_amount', none = false } = {}) => {
  const amt = b[amountKey];
  if (amt == null || amt === '') { ic.set({ mode: 'AUTO' }); return; }
  if (none && num(amt) === 0) { ic.set({ mode: 'NONE' }); return; }
  // mode first, then the count (set() fills a default count when the mode changes)
  if (num(b.interest_days) > 0) { ic.set({ mode: 'DAYS' }); ic.set({ days: String(b.interest_days) }); }
  else if (num(b.months_paid) > 0) { ic.set({ mode: 'MONTHS' }); ic.set({ months: num(b.months_paid) }); }
  else { ic.set({ mode: 'AMOUNT' }); ic.set({ amount: String(amt) }); }
  if (b[rateKey] != null && b[rateKey] !== '' && (num(b.interest_days) > 0 || num(b.months_paid) > 0)) {
    ic.set({ unit: b[unitKey] || 'PM' });
    ic.set({ rate: String(b[rateKey]) });
  }
};

/** where each screen lives - the "Open in screen" link (loan screens also get ?loan=) */
export const SCREEN_PATH = {
  loan_new: '/loans/new', loan_old: '/loans/old', loan_release: '/loans/release', loan_interest: '/loans/part-payment',
  loan_part_payment: '/loans/part-payment', loan_topup: '/loans/topup', loan_renewal: '/loans/reloan', loan_edit: '/loans/edit',
  bank_pledge: '/bank/pledge', bank_accounts: '/bank/accounts',
};
export const screenLink = (r) => {
  const base = SCREEN_PATH[r.screen_key];
  if (!base || r.method === 'DELETE') return null;
  const q = new URLSearchParams({ approval: String(r.id) });
  if (r.screen_key.startsWith('loan_') && r.entity_id) q.set('loan', String(r.entity_id));
  if (r.screen_key === 'bank_accounts' && r.entity_id) q.set('edit', String(r.entity_id));
  return `${base}?${q}`;
};

export function useApprovalDraft(screens) {
  const [sp] = useSearchParams();
  const navigate = useNavigate();
  const { branch } = useAuth();
  const id = Number(sp.get('approval')) || null;
  const { data: r, isError, error } = useFetch(id ? `/approvals/${id}` : null);
  const list = [].concat(screens);
  // only a draft of this screen that this manager may still change
  const usable = !!r && list.includes(r.screen_key) && r.canDecide && ['PENDING', 'APPROVED'].includes(r.status);
  const wrongBranch = usable && r.branch_id && String(branch) !== String(r.branch_id);
  const active = usable && !wrongBranch;
  useEffect(() => {
    if (!active) { setApprovalEdit(null); return undefined; }
    setApprovalEdit({ id: r.id, method: r.method, apiPath: r.api_path, status: r.status });
    return () => setApprovalEdit(null);
  }, [active, r?.id, r?.status]); // eslint-disable-line react-hooks/exhaustive-deps
  // fill the screen once per request
  const filled = useRef(null);
  const take = () => { if (!active || filled.current === r.id) return null; filled.current = r.id; return r.body; };

  const close = () => navigate('/approvals');
  const problem = id && (isError ? error?.message : r && !usable ? `Request #${id} cannot be changed here (${String(r.status).toLowerCase()}${r.canDecide ? '' : ', not yours to approve'}).`
    : wrongBranch ? `Request #${id} belongs to ${r.branch_name} - switch to that branch first.` : null);
  const banner = id ? (
    <div role="status" className={`flex shrink-0 flex-wrap items-center gap-2 rounded-md border px-3 py-1.5 text-[13px] ${problem ? 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200' : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200'}`}>
      <ShieldCheck className="size-4 shrink-0" />
      <span className="min-w-0 flex-1">
        {problem || <>Correcting request <b>#{r?.id}</b> from <b>{r?.requested_by_name}</b> - {r?.title}. Change anything, then <b>Save</b>: it is {r?.status === 'PENDING' ? 'approved' : 'updated'} with your changes (nothing is saved to the books until the counter completes it).</>}
      </span>
      <button type="button" onClick={close} className="flex items-center gap-1 rounded-md border border-current/30 px-2 py-0.5 text-[12px] font-bold hover:bg-white/50"><X className="size-3.5" />Back to Approvals</button>
    </div>
  ) : null;
  return { id, active, request: r, take, key: active ? r.id : null, banner };
}
