/**
 * Manager approval for money / record entries (Roles & Permissions -> "Needs approval").
 *
 *   router.post('/:id/release', permit(...), requireBranch, approvalGate('loan_release'), handler)
 *
 * 1. A user whose role needs approval for the screen sends the entry as usual: nothing is saved,
 *    the request body is kept as a DRAFT (approval_requests, PENDING) and the server answers 202.
 * 2. A manager (permission "Approve requests") sees every detail, may edit it, then approves or rejects.
 * 3. The staff member completes it: the same endpoint is called with { approval_request_id } only.
 *    The gate swaps in the APPROVED body (the counter cannot change it), runs the normal handler and
 *    marks the request COMPLETED - or back to APPROVED with the error, so it can be fixed and tried again.
 */
import crypto from 'node:crypto';
import { query, queryOne, dryRun } from '#config/db.js';
import { ApiError } from '#utils/ApiError.js';
import { num } from '#utils/money.js';
import { audit } from '#services/audit.service.js';
import { can, needsApproval } from '#middleware/auth.js';

export const canApprove = (user) => can(user, 'approvals', 'edit');

const SCREEN_WORD = {
  loan_new: 'New loan', loan_old: 'Old loan entry', loan_release: 'Release', loan_interest: 'Interest receipt',
  loan_part_payment: 'Part payment', loan_topup: 'Top-up', loan_renewal: 'Re-loan', loan_edit: 'Edit loan record',
  bank_pledge: 'Pledge to bank', bank_accounts: 'Bank account',
};
export const screenWord = (k) => SCREEN_WORD[k] || k;

/** never kept: approver passwords (discount approval) and our own id */
export const cleanBody = (body) => {
  const b = { ...(body || {}) };
  delete b.approval; delete b.approval_request_id;
  return b;
};
const pathOf = (req) => `${req.baseUrl}${req.path}`.replace(/\/+$/, '');
export const parseJson = (v) => (typeof v === 'string' ? JSON.parse(v) : v);
const parse = parseJson;
export const bodyHash = (method, path, body) => crypto.createHash('sha1').update(`${method} ${path} ${JSON.stringify(body)}`).digest('hex');

/** the request's money for the list (worked out again whenever a manager changes the request) */
export const amountOf = (screen, body = {}) => (({
  loan_new: num(body.principal), loan_old: num(body.principal),
  loan_interest: num(body.interest_amount) + num(body.penal_amount), loan_part_payment: num(body.principal_amount) + num(body.interest_amount),
  loan_topup: num(body.amount), loan_renewal: num(body.new_principal), loan_edit: num(body.principal), bank_pledge: num(body.amount),
}[screen]) || null);

/** a short line for the list + the amount + the branch the entry belongs to */
const describe = async (screen, req, body) => {
  const id = Number(req.params.id) || null;
  let branchId = req.branchId || null;
  let title = screenWord(screen);
  let amount = null;
  if (screen.startsWith('loan_') && id) {
    const l = await queryOne('SELECT l.id, l.branch_id, l.bill_no, c.name customer FROM loans l JOIN customers c ON c.id = l.customer_id WHERE l.id = :id', { id });
    if (!l || !req.branchIds.includes(l.branch_id)) throw ApiError.notFound('Loan not found');
    branchId = l.branch_id;
    title = `${title} · Loan ${l.bill_no} · ${l.customer}`;
    amount = { loan_interest: num(body.interest_amount) + num(body.penal_amount), loan_part_payment: num(body.principal_amount) + num(body.interest_amount),
      loan_topup: num(body.amount), loan_renewal: num(body.new_principal), loan_edit: num(body.principal), loan_release: null }[screen] ?? null;
  } else if (screen === 'loan_new' || screen === 'loan_old') {
    const c = body.customer_id ? await queryOne('SELECT name FROM customers WHERE id = :id', { id: body.customer_id }) : null;
    title = `${title} · ${c?.name || 'customer ?'}${body.manual_bill_no ? ` · Bill book ${body.manual_bill_no}` : ''}`;
    amount = num(body.principal);
  } else if (screen === 'bank_pledge') {
    title = `${title} · Pledge no ${body.pledge_no || '-'} · ${(body.loan_ids || []).length} loans`;
    amount = num(body.amount);
  } else if (screen === 'bank_accounts') {
    const existing = id ? await queryOne('SELECT bank_name, account_no, branch_id FROM bank_accounts WHERE id = :id', { id }) : null;
    if (id && (!existing || !req.branchIds.includes(existing.branch_id))) throw ApiError.notFound('Bank account not found');
    if (existing) branchId = existing.branch_id;
    const word = req.method === 'DELETE' ? 'Delete bank account' : id ? 'Edit bank account' : 'New bank account';
    title = `${word} · ${(req.method === 'DELETE' ? existing?.bank_name : body.bank_name) || existing?.bank_name || '-'} ${(req.method === 'DELETE' ? existing?.account_no : body.account_no) || ''}`.trim();
  }
  return { title: title.slice(0, 250), amount: amount || null, branchId, entityId: id };
};

/** run the approved draft through the normal handler */
const runApproved = async (req, res, next, rid, screen) => {
  const r = await queryOne('SELECT * FROM approval_requests WHERE id = :id', { id: rid });
  if (!r) throw ApiError.notFound('Approval request not found');
  if (r.screen_key !== screen || r.method !== req.method || r.path !== pathOf(req)) throw ApiError.badRequest('This approval belongs to another entry');
  if (r.branch_id && !req.branchIds.includes(r.branch_id)) throw ApiError.notFound('Approval request not found');
  if (r.branch_id && req.branchId && r.branch_id !== req.branchId) throw ApiError.badRequest('Switch to the branch of this request to complete it');
  if (r.requested_by !== req.user.id && !canApprove(req.user)) throw ApiError.forbidden('Only the person who asked, or a manager, can complete this');
  const why = { PENDING: 'is still waiting for manager approval', REJECTED: 'was rejected', COMPLETED: 'is already completed', CANCELLED: 'was cancelled', PROCESSING: 'is being completed now' }[r.status];
  if (why) throw ApiError.conflict(`Request #${r.id} ${why}`);
  // one completion only, even if Complete is pressed twice
  const lock = await query("UPDATE approval_requests SET status = 'PROCESSING', last_error = NULL WHERE id = :id AND status = 'APPROVED'", { id: r.id });
  if (!lock.affectedRows) throw ApiError.conflict(`Request #${r.id} is being completed now`);

  req.body = parse(r.body);
  req.approvedRequest = { id: r.id, approvedBy: r.decided_by };
  // the outcome is written BEFORE the answer goes back, so the screen never sees "completing" after it is done
  let settled = false;
  const settle = async (status, data) => {
    if (settled) return;
    settled = true;
    const ok = status < 400;
    const d = data?.data;
    // what was made: loan / transaction / bank pledge / bank account ids, for the request's history
    const result = ok ? { status, loan_id: d?.loan?.loan?.id ?? d?.loan?.id ?? null, transaction_id: d?.transaction?.id ?? null, id: d?.id ?? null, bill_no: d?.loan?.bill_no ?? d?.loan?.loan?.bill_no ?? null } : null;
    try {
      await query(ok
        ? "UPDATE approval_requests SET status = 'COMPLETED', completed_by = :u, completed_at = NOW(), result = :res, last_error = NULL WHERE id = :id"
        : "UPDATE approval_requests SET status = 'APPROVED', last_error = :err WHERE id = :id",
      { id: r.id, u: req.user.id, res: JSON.stringify(result), err: String(data?.message || `Failed (${status})`).slice(0, 500) });
      if (ok) audit(req, 'APPROVAL_COMPLETED', 'approval_requests', r.id, { screen, result });
    } catch { /* the entry itself is saved (or not) - only the request's status could not be written */ }
  };
  const json = res.json.bind(res);
  res.json = (data) => { settle(res.statusCode, data).finally(() => json(data)); return res; };
  // answered without json (should not happen): still never leave the request stuck in PROCESSING
  res.on('finish', () => { settle(res.statusCode, null); });
  return next();
};

/**
 * Rehearse the entry with the real handler (every check it has: dates, limits, eligibility, loan state, bill book …)
 * inside a transaction that is always rolled back. Resolves with the handler's answer, which is NOT sent.
 * The handler works on a copy of the body (it may fill in numbers), so the draft keeps exactly what was sent.
 */
const rehearse = (req, res, next) => new Promise((resolve) => {
  const original = req.body;
  const status0 = res.statusCode;
  const { status, json } = res;
  let code = 200;
  let finished = false;
  const done = (out) => {
    if (finished) return;
    finished = true;
    res.status = status; res.json = json; res.statusCode = status0; req.body = original;
    delete req.approvalDryRun;
    resolve(out);
  };
  res.status = (c) => { code = c; return res; };
  res.json = (data) => { done({ status: code, data }); return res; };
  req.body = structuredClone(original);
  req.approvalDryRun = true;   // a discount above the limit is covered by the manager's approval
  dryRun(() => new Promise((ok) => {
    const t = setTimeout(() => { done({ status: 500, data: { message: 'Checking the entry took too long - try again' } }); ok(); }, 20000);
    const fin = (out) => { clearTimeout(t); ok(out); };
    const wrapJson = res.json;
    res.json = (data) => { wrapJson(data); fin(); return res; };
    // errors thrown by the handler reach the error handler, which answers with res.status().json() - captured above
    Promise.resolve(next()).catch((err) => { done({ status: err.status || 500, data: { message: err.message } }); fin(); });
  })).catch((err) => done({ status: 500, data: { message: err.message } }));
});

export const approvalGate = (screen) => async (req, res, next) => {
  const rid = Number(req.body?.approval_request_id || req.query?.approval_request_id) || 0;
  if (rid) return runApproved(req, res, next, rid, screen);
  if (!needsApproval(req.user, screen)) return next();

  // the same checks as saving it - a wrong entry is refused now, not after the manager approves it
  const check = await rehearse(req, res, next);
  if (check.status >= 400) return res.status(check.status).json(check.data ?? { message: 'This entry cannot be saved' });

  const body = cleanBody(req.body);
  const path = pathOf(req);
  const hash = bodyHash(req.method, path, body);
  // the same entry sent twice (double click / Save pressed again) = the same request
  const dup = await queryOne(`SELECT id, title, status FROM approval_requests
    WHERE requested_by = :u AND body_hash = :h AND status IN ('PENDING', 'APPROVED') LIMIT 1`, { u: req.user.id, h: hash });
  if (dup) return res.status(202).json({ approval: { ...dup, duplicate: true }, message: `Already sent for manager approval - request #${dup.id}` });

  const d = await describe(screen, req, body);
  const json = JSON.stringify(body);
  const ins = await query(`INSERT INTO approval_requests (branch_id, screen_key, method, path, entity_id, title, amount, body, original_body, body_hash, requested_by)
    VALUES (:b, :s, :m, :p, :e, :t, :a, :body, :body, :h, :u)`,
  { b: d.branchId, s: screen, m: req.method, p: path, e: d.entityId, t: d.title, a: d.amount, body: json, h: hash, u: req.user.id });
  audit(req, 'APPROVAL_REQUESTED', 'approval_requests', ins.insertId, { screen, title: d.title });
  return res.status(202).json({ approval: { id: ins.insertId, title: d.title, status: 'PENDING' }, message: `Sent for manager approval - request #${ins.insertId}` });
};
