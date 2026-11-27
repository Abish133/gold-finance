import { useEffect, useMemo, useState } from 'react';
import { useApprovalDraft, fillInterest } from '@/features/approvals/draftEdit';
import { useNavigate, useSearchParams } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { Plus, IndianRupee, Layers, Percent, TrendingUp, Receipt, BadgePercent } from 'lucide-react';
import { toast } from 'sonner';
import dayjs from 'dayjs';
import { Button, Field, Input, Select } from '@/components/ui';
import { useFetch, useLookups } from '@/hooks/useApi';
import { usePrinter } from '@/features/print/usePrinter';
import { api, isQueued } from '@/lib/api';
import { amount, date, money, n, round2, today, weight } from '@/lib/format';
import { useInterestChoice, InterestChoice, oldInterest } from './InterestChoice';
import { DeskScreen, Panel, Line, BigTotal, GoldButton, ExitButton, useKeys, LoanFinder, CustomerCard, CustomerLedgerDrawer, ItemPhotoPanel, ItemEntry, LtvBar, useLoan, useApproval, PayDrawer, LoanHead, Chip, loanCustomer, INTEREST_TYPES, fineRate, valueOf , SchemeCounting, yearlyRate, countingScheme } from './desk';

const parseSlabs = (s) => (typeof s === 'string' ? JSON.parse(s) : s) || [];

/** Re-loan (desktop: frmReLoan) - release the old loan and make a new loan in one step. */
export default function ReLoanPage() {
  const [sp, setSp] = useSearchParams();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { full, isLoading } = useLoan(sp.get('loan'));
  const { data: lk } = useLookups();
  const { data: settings } = useFetch('/admin/settings');
  const next = useFetch('/loans/next-number');
  const { printLoan, printerUi } = usePrinter();
  const approval = useApproval();
  const [f, setF] = useState({ new_principal: '', interest_rate: '', interest_type: 'COMPOUND', doc_charges: '0', discount: '', scheme_id: '' });
  const [extra, setExtra] = useState([]);
  const [photo, setPhoto] = useState(null);
  const [payOpen, setPayOpen] = useState(false);
  const others = useFetch(full?.loan ? '/loans' : null, { customer_id: full?.loan?.customer_id, status: 'OPEN', pageSize: 50 });
  const [ledger, setLedger] = useState(false);
  const [saving, setSaving] = useState(false);
  const set = (p) => setF((s) => ({ ...s, ...p }));
  const l = full?.loan;
  const c = full?.calc;

  useEffect(() => {
    if (!l) return;
    setF((s) => ({ ...s, scheme_id: '', interest_rate: String(yearlyRate(l.interest_rate, l.rate_type)), interest_type: l.interest_type || 'COMPOUND', new_principal: String(n(l.current_principal)), discount: '' }));
    setExtra([]); setPhoto(l.item_photo); setPayOpen(false);
  }, [l?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // scheme is optional: empty by default = the new loan keeps the old loan's scheme
  const scheme = (lk?.schemes || []).find((s) => String(s.id) === String(f.scheme_id || l?.scheme_id));
  const metalRate = (code) => fineRate(lk?.rates.find((r) => r.metal_id === lk.metals.find((m) => m.code === code)?.id));
  const goldRate = metalRate('GOLD');
  const silverRate = metalRate('SILVER');
  const itemRate = (i) => (i.metal_code === 'SILVER' ? silverRate : goldRate);
  // interest to settle on the old loan: Auto (due + penal) or Manual (months / days / amount, typed rate)
  const icOld = useInterestChoice({ basis: 'DUE', calc: c, loan: l, txns: full?.transactions, settings, resetKey: l?.id,
    auto: c ? round2(c.interestDue + c.penalDue) : 0, autoLabel: c ? `${Math.max(1, c.monthsDue)} month${c.monthsDue > 1 ? 's' : ''}` : '',
    rateLabel: 'Rate for the old loan', rateSource: "old loan's rate" });
  const oldTotal = c ? round2(c.principalOutstanding + icOld.interest) : 0;
  const valueToday = useMemo(() => round2((full?.items || []).reduce((s, i) => s + valueOf(n(i.net_wt) * n(i.purity) / 100, itemRate(i)), 0) + extra.reduce((s, i) => s + n(i.value), 0)), [full, extra, goldRate, silverRate]);
  const np = n(f.new_principal);
  const monthly = n(f.interest_rate) / 1200;   // rate box is % a year
  // advance interest on the new loan: Auto (scheme months) / Manual / None
  const advMonths = n(scheme?.advance_interest_months) || 1;
  const icAdv = useInterestChoice({ basis: 'ADVANCE', settings, allowNone: true, resetKey: l?.id,
    monthly: Math.round(np * monthly), loanRate: round2(n(f.interest_rate) / 12), base: np,
    auto: Math.round(np * monthly * advMonths), autoLabel: `${advMonths} month${advMonths > 1 ? 's' : ''}`, defaultMonths: advMonths, defaultDays: 30,
    rateLabel: 'Advance rate (only for this advance)', rateSource: 'new loan Int. % above' });
  const adv = icAdv.interest;
  const deductions = round2(adv + n(f.doc_charges));
  const payToCustomer = round2(np - oldTotal + n(f.discount) - n(f.doc_charges) - adv);
  const rateOf = (code) => lk?.rates.find((r) => r.metal_id === lk.metals.find((m) => m.code === code)?.id);
  const otherOpen = (others.data || []).filter((x) => x.id !== l?.id);
  // manager correcting a draft (Approvals → Open in screen): fill the screen from it; Save approves it with the changes
  const draft = useApprovalDraft('loan_renewal');
  useEffect(() => {
    if (!c || !lk) return;
    const b = draft.take();
    if (!b) return;
    set({ new_principal: String(b.new_principal ?? n(l.current_principal)), scheme_id: b.scheme_id ? String(b.scheme_id) : '', interest_rate: String(b.interest_rate ?? ''),
      interest_type: b.interest_type || l.interest_type || 'COMPOUND', doc_charges: String(b.doc_charges ?? 0), discount: n(b.discount) ? String(b.discount) : '' });
    const silverId = lk.metals.find((m) => m.code === 'SILVER')?.id;
    setExtra((b.add_items || []).map((it, k) => ({ ...it, key: `draft-${k}-${it.item_name}`, metal: it.metal_code === 'SILVER' || (it.metal_id && it.metal_id === silverId) ? 'SILVER' : 'GOLD' })));
    if (b.item_photo) setPhoto(b.item_photo);
    fillInterest(icOld, b, { rateKey: 'old_interest_rate', unitKey: 'old_interest_rate_unit' });
    icAdv.set(n(b.advance_interest) > 0 ? { mode: 'AMOUNT', amount: String(b.advance_interest) } : { mode: 'NONE' });
  }, [draft.key, !!c, lk]); // eslint-disable-line react-hooks/exhaustive-deps

  const start = () => {
    if (!l || np <= 0) return toast.error('Enter new loan amount');
    if (icOld.error || icAdv.error) return toast.error(icOld.error || icAdv.error);
    if (Math.abs(payToCustomer) > 0) setPayOpen(true); else save([]);
  };

  const save = async (payments) => {
    if (!l || np <= 0) return toast.error('Enter new loan amount');
    setSaving(true);
    try {
      const r = await approval.run((ap) => api.post(`/loans/${l.id}/renew`, {
        date: today(), new_principal: np, scheme_id: f.scheme_id || null, interest_rate: f.interest_rate, rate_type: 'YEARLY', interest_type: f.interest_type, doc_charges: f.doc_charges, advance_interest: adv, ...oldInterest(icOld.payload),
        discount: f.discount, add_items: extra.map(({ key, metal, ...i }) => i), item_photo: photo, payments, rate_per_gram: goldRate, silver_rate: silverRate, rate_basis: 100, approval: ap,
      }));
      setPayOpen(false);
      toast.success(`Re-loan saved as #${r.data.loan.bill_no}`, { duration: 8000, action: { label: 'Print', onClick: () => printLoan(r.data) } });
      qc.invalidateQueries({ queryKey: ['/loans'] });
      if (settings?.PRINT_AFTER_LOAN !== '0') printLoan(r.data);
      setSp({ loan: r.data.loan.id });
    } catch (e) {
      if (isQueued(e)) { setPayOpen(false); setSp({}); return; }   // sent for manager approval - clear for the next customer
      if (e.message !== 'Approval cancelled') toast.error(e.message);
    } finally { setSaving(false); }
  };
  useKeys({ f2: start, f5: () => l && setLedger(true), f6: () => icAdv.set({ mode: icAdv.mode === 'NONE' ? 'AUTO' : 'NONE' }), 'ctrl+n': () => setSp({}), escape: () => navigate('/') }, [l, f, extra, photo, payToCustomer, icAdv.mode, icOld.error, icAdv.error]);

  return (
    <>
      {draft.banner}
      <DeskScreen title="Re-loan" subtitle="Release the old loan and make a new loan in one step"
        tiles={[{ label: 'New loan no', value: next.data?.bill_no }, { label: 'Bill book', value: next.data?.bill_book_next || '-' }, { label: 'Billing date', value: dayjs().format('DD/MM/YYYY') },
          { label: 'Gold · Silver', value: `${rateOf('GOLD') ? amount(fineRate(rateOf('GOLD'))) : '-'} · ${rateOf('SILVER') ? amount(fineRate(rateOf('SILVER'))) : '-'}`, gold: true }]}
        left={<>
          <LoanFinder label="Find old loan" onLoad={(id) => setSp({ loan: id })} loading={isLoading} />
          <Panel title="Customer · F5 ledger"><CustomerCard customer={loanCustomer(l)} onLedger={l ? () => setLedger(true) : null} rows={[['Other open loans', otherOpen.length ? otherOpen.map((x) => `#${x.bill_no}`).join(', ') : 'none']]} /></Panel>
          <ItemPhotoPanel value={photo} onChange={setPhoto} customerId={l?.customer_id} />
        </>}
        center={<>
          <Panel title="Old loan" bodyClassName="flex flex-col p-0" className="[&>header]:hidden">
            <LoanHead loan={l} prefix="Old loan" chips={<Chip tone="gold">{c ? `${Math.max(1, c.monthsDue)} month${c.monthsDue > 1 ? 's' : ''}` : ''}</Chip>}
              cells={[['Loan date', l && date(l.loan_date)], ['Loan amount', c && amount(c.principalOutstanding)], [`Interest · ${c ? `${Math.max(1, c.monthsDue)} M` : ''}`, c && amount(c.totalInterest + c.penalDue)], ['Paid before', c && amount(c.interestPaid)], ['Old loan total', amount(oldTotal)]]} />
            <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="navy-gradient text-white"><tr><th className="px-2 py-2 text-left">#</th><th className="px-2 text-left">Item</th><th className="px-2 text-center">Metal</th><th className="px-2 text-right">Pcs</th><th className="px-2 text-right">Gross</th><th className="px-2 text-right">Less</th><th className="px-2 text-right">Net wt</th><th className="px-2 text-right">Purity</th><th className="px-2 text-right">Value today</th><th className="w-20" /></tr></thead>
              <tbody className="divide-y divide-ink-200">
                {(full?.items || []).map((i, k) => <tr key={i.id}><td className="px-2 py-1.5">{k + 1}</td><td className="px-2 font-semibold">{i.item_name}</td><td className="px-2 text-center"><Chip tone={i.metal_code === 'SILVER' ? 'ink' : 'gold'}>{i.metal_code || 'GOLD'}</Chip></td><td className="num px-2 text-right">{i.pcs}</td><td className="num px-2 text-right">{weight(i.gross_wt)}</td><td className="num px-2 text-right">{weight(i.stone_wt)}</td><td className="num px-2 text-right">{weight(i.net_wt)}</td><td className="num px-2 text-right">{n(i.purity)}</td><td className="num px-2 text-right">{amount(valueOf(n(i.net_wt) * n(i.purity) / 100, itemRate(i)))}</td><td className="px-2 text-center"><Chip tone="green">Keep</Chip></td></tr>)}
                {extra.map((i, k) => <tr key={i.key} className="bg-emerald-50"><td className="px-2 py-1.5">+{k + 1}</td><td className="px-2 font-semibold">{i.item_name} <span className="text-xs text-emerald-700">(new)</span></td><td className="px-2 text-center"><Chip tone={i.metal === 'SILVER' ? 'ink' : 'gold'}>{i.metal || 'GOLD'}</Chip></td><td className="num px-2 text-right">{i.pcs}</td><td className="num px-2 text-right">{weight(i.gross_wt)}</td><td className="num px-2 text-right">{weight(i.stone_wt)}</td><td className="num px-2 text-right">{weight(i.net_wt)}</td><td className="num px-2 text-right">{n(i.purity)}</td><td className="num px-2 text-right">{amount(i.value)}</td><td className="px-2 text-center"><button type="button" className="text-xs font-bold text-rose-600" onClick={() => setExtra(extra.filter((x) => x.key !== i.key))}>Remove</button></td></tr>)}
              </tbody></table></div>
            <div className="flex-1" />
            <p className="border-t border-ink-200 px-4 py-2 text-sm font-semibold">New loan · {(full?.items?.length || 0) + extra.length} items · {(full?.items || []).concat(extra).reduce((t, i) => t + n(i.pcs), 0)} pcs · net {weight((full?.items || []).concat(extra).reduce((t, i) => t + n(i.net_wt), 0))} g · value today {money(valueToday)}</p>
          </Panel>
          <Panel title="Add item (F4)"><ItemEntry loanOn={l?.loan_on || 'GOLD'} rates={{ gold: goldRate, silver: silverRate }} lookups={lk} onAdd={(it) => setExtra([...extra, it])} /></Panel>
        </>}
        right={(
          <Panel title="New loan" bodyClassName="flex flex-col gap-2">
            <div className="flex flex-1 flex-col gap-2">
              <Field label="New loan amount"><Input type="number" prefix={<IndianRupee className="size-4" />} className="!h-11 text-right text-xl font-bold" value={f.new_principal} onChange={(e) => set({ new_principal: e.target.value })} onFocus={(e) => e.target.select()} /></Field>
              <Field label="Scheme (optional)" hint={!f.scheme_id && l?.scheme_code ? `none chosen = same as old loan (${l.scheme_code})` : undefined}><Select prefix={<Layers className="size-3.5" />} value={f.scheme_id} placeholder="No scheme"
                onChange={(e) => { const s = lk.schemes.find((x) => String(x.id) === e.target.value); const sr = s && parseSlabs(s.slabs)[0]?.rate; set({ scheme_id: e.target.value, interest_rate: s ? (sr == null ? f.interest_rate : String(yearlyRate(sr, s.rate_type))) : String(yearlyRate(l?.interest_rate, l?.rate_type)) }); }} options={(lk?.schemes || []).map((s) => ({ value: s.id, label: `${s.code} · ${s.name}` }))} /></Field>
              <div className="grid grid-cols-2 gap-2">
                <Field label="New loan Int. % P.A." hint={n(f.interest_rate) ? `= ${round2(n(f.interest_rate) / 12)}% a month` : "the new loan's rate a year"}><Input type="number" prefix={<Percent className="size-3.5" />} value={f.interest_rate} onChange={(e) => set({ interest_rate: e.target.value })} /></Field>
                <Field label="Calculation"><Select prefix={<TrendingUp className="size-3.5" />} value={f.interest_type} onChange={(e) => set({ interest_type: e.target.value })} options={INTEREST_TYPES} /></Field>
                <Field label="Doc charges"><Input type="number" prefix={<Receipt className="size-3.5" />} value={f.doc_charges} onChange={(e) => set({ doc_charges: e.target.value })} /></Field>
              </div>
              <SchemeCounting scheme={countingScheme(scheme, f.interest_type)} settings={settings} />
              <InterestChoice ic={icAdv} title="Advance interest (F6)" disabled={!l} />
              <InterestChoice ic={icOld} title="Interest on old loan" approvalLimit={n(settings?.DISCOUNT_APPROVAL_LIMIT)} disabled={!l} />
              <LtvBar value={valueToday ? (np / valueToday) * 100 : 0} max={n(scheme?.ltv_percent || 75)} safe={settings?.LTV_SAFE_PERCENT} warn={settings?.LTV_WARN_PERCENT} suffix="(value today)" />
              <div className="flex min-h-28 flex-1 flex-col justify-evenly rounded-md border border-ink-200 bg-ink-50/50 px-2.5 py-1 dark:border-ink-800 dark:bg-ink-800/30 [&>div:not(:last-child)]:border-b [&>div]:border-dashed [&>div]:border-ink-200 dark:[&>div]:border-ink-700">
                <Line label={`Old loan total (loan + interest ${amount(icOld.interest)})`} value={amount(oldTotal)} />
                <div className="grid grid-cols-[1fr_120px] items-center gap-2 py-1 text-[13px]"><span>Less: discount on interest</span><Input type="number" prefix={<BadgePercent className="size-3.5" />} className="!h-8 text-right" value={f.discount} onChange={(e) => set({ discount: e.target.value })} /></div>
                <Line label="Less: advance interest + charges" value={amount(deductions)} minus />
              </div>
              {settings?.DISCOUNT_APPROVAL_LIMIT && <p className="text-[11px] text-ink-400">Discount above ₹{settings.DISCOUNT_APPROVAL_LIMIT} needs admin approval.</p>}
            </div>
            {/* pinned to the bottom of the panel */}
            <div className="desk-actions space-y-2">
              <BigTotal label={payToCustomer > 0 ? 'Pay to customer' : 'Receive from customer'} value={Math.abs(payToCustomer)} tone={payToCustomer > 0 ? 'navy' : 'green'} />
              <GoldButton disabled={!l || l.status !== 'OPEN' || saving} loading={saving && !payOpen} onClick={start}>Save Re-loan (F2)</GoldButton>
            </div>
          </Panel>
        )}
        footerLeft={<Button variant="soft-danger" icon={Plus} onClick={() => setSp({})}>New / Clear (Ctrl+N)</Button>}
        footerRight={<ExitButton />}
        hints={[['Enter', 'Load loan'], ['F3', 'Bill book no'], ['F4', 'Add item'], ['F5', 'Customer ledger'], ['F6', 'Advance interest'], ['F2', 'Save'], ['Ctrl+N', 'Clear'], ['Esc', 'Exit']]}
      />
      <CustomerLedgerDrawer customerId={ledger ? l?.customer_id : null} onClose={() => setLedger(false)} />
      <PayDrawer open={payOpen} onClose={() => setPayOpen(false)} direction={payToCustomer > 0 ? 'pay' : 'receive'} total={Math.abs(payToCustomer)} loading={saving} onConfirm={save}
        title={`${payToCustomer > 0 ? 'Pay Customer' : 'Receive from Customer'} · Re-loan #${l?.bill_no || ''}`} subtitle={l && `${l.customer_name} · new loan ${money(np)}`} />
      {approval.ui}
      {printerUi}
    </>
  );
}
