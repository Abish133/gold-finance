/**
 * Approvals screen: managers review the drafts (see middleware/approval.js), edit, approve or reject;
 * the person who asked sees the answer and completes the approved entry from the same screen.
 */
import { Router } from 'express';
import { query, queryOne } from '#config/db.js';
import { ApiError } from '#utils/ApiError.js';
import { audit } from '#services/audit.service.js';
import { canApprove, cleanBody, parseJson, bodyHash, screenWord, amountOf } from '#middleware/approval.js';
import { getLoanFull } from '#modules/loans/loans.service.js';

const router = Router();

const SELECT = `SELECT a.id, a.branch_id, a.screen_key, a.method, a.path, a.entity_id, a.title, a.amount, a.status, a.edited,
    a.requested_by, a.requested_at, a.decided_by, a.decided_at, a.decision_note, a.completed_by, a.completed_at, a.result, a.last_error,
    ru.full_name AS requested_by_name, du.full_name AS decided_by_name, cu.full_name AS completed_by_name, b.name AS branch_name
  FROM approval_requests a
  LEFT JOIN users ru ON ru.id = a.requested_by LEFT JOIN users du ON du.id = a.decided_by LEFT JOIN users cu ON cu.id = a.completed_by
  LEFT JOIN branches b ON b.id = a.branch_id`;

const inMyBranches = (req, r) => !r.branch_id || req.branchIds.includes(r.branch_id);
const rowOut = (r) => ({ ...r, screen_label: screenWord(r.screen_key), result: r.result ? parseJson(r.result) : null, api_path: String(r.path).replace(/^\/api/, '') });

/** the request, if this user may see it (a manager of its branch, or the person who asked) */
const loadFor = async (req, id) => {
  const r = await queryOne(`${SELECT} WHERE a.id = :id`, { id });
  if (!r || !inMyBranches(req, r)) throw ApiError.notFound('Approval request not found');
  if (r.requested_by !== req.user.id && !canApprove(req.user)) throw ApiError.notFound('Approval request not found');
  return r;
};

/** a manager deciding: not on their own request (except the Super Admin) */
const assertDecider = (req, r) => {
  if (!canApprove(req.user)) throw ApiError.forbidden('You are not allowed to approve requests');
  if (r.requested_by === req.user.id && !req.user.is_super_admin) throw ApiError.forbidden('You cannot approve your own request - ask another manager');
};

router.get('/', async (req, res) => {
  const where = ['(a.branch_id IS NULL OR a.branch_id IN (:b))'];
  const p = { b: req.branchIds, u: req.user.id };
  // managers see everyone's requests of their branches; others only their own
  if (!canApprove(req.user) || req.query.mine === '1') where.push('a.requested_by = :u');
  if (req.query.status) { where.push('a.status IN (:st)'); p.st = String(req.query.status).split(',').filter(Boolean); }
  const rows = await query(`${SELECT} WHERE ${where.join(' AND ')} ORDER BY a.status = 'PENDING' DESC, a.status = 'APPROVED' DESC, a.id DESC LIMIT 300`, p);
  res.json({ data: rows.map(rowOut), canApprove: canApprove(req.user) });
});

/** for the badge: waiting for me (manager) + approved and ready for me to complete */
router.get('/count', async (req, res) => {
  const p = { b: req.branchIds, u: req.user.id };
  const [[waiting], [ready], [mine]] = await Promise.all([
    canApprove(req.user)
      ? query(`SELECT COUNT(*) c FROM approval_requests WHERE status = 'PENDING' AND (branch_id IS NULL OR branch_id IN (:b))
          ${req.user.is_super_admin ? '' : 'AND requested_by <> :u'}`, p)
      : [{ c: 0 }],
    query("SELECT COUNT(*) c FROM approval_requests WHERE status = 'APPROVED' AND requested_by = :u", p),
    query("SELECT COUNT(*) c FROM approval_requests WHERE status = 'PENDING' AND requested_by = :u", p),
  ]);
  res.json({ data: { waiting: Number(waiting.c), ready: Number(ready.c), myPending: Number(mine.c), canApprove: canApprove(req.user) } });
});

router.get('/:id', async (req, res) => {
  const r = await loadFor(req, req.params.id);
  const raw = await queryOne('SELECT body, original_body FROM approval_requests WHERE id = :id', { id: r.id });
  const body = parseJson(raw.body);
  // everything the manager needs to judge the entry
  const context = {};
  if (r.screen_key.startsWith('loan_') && r.entity_id) {
    context.loan = await getLoanFull(req, r.entity_id).catch(() => null);
  }
  if (['loan_new', 'loan_old'].includes(r.screen_key) || (r.screen_key === 'loan_edit' && body.customer_id)) {
    context.customer = body.customer_id ? await queryOne('SELECT id, customer_no, name, relation_type, relation_name, phone, area, city, status FROM customers WHERE id = :id', { id: body.customer_id }) : null;
  }
  if (body.scheme_id) context.scheme = await queryOne('SELECT id, code, name, rate_type, ltv_percent FROM schemes WHERE id = :id', { id: body.scheme_id });
  if (r.screen_key === 'bank_pledge') {
    const ids = (body.loan_ids || []).map(Number).filter(Boolean);
    context.loans = ids.length ? await query('SELECT l.id, l.bill_no, l.loan_date, l.net_wt, l.current_principal, c.name customer FROM loans l JOIN customers c ON c.id = l.customer_id WHERE l.id IN (:ids)', { ids }) : [];
  }
  // bank account edit / delete: the account as it is now, for the "now → after" view
  if (r.screen_key === 'bank_accounts' && r.entity_id) {
    context.bankAccount = await queryOne('SELECT * FROM bank_accounts WHERE id = :id AND branch_id IN (:b)', { id: r.entity_id, b: req.branchIds });
  }
  if (body.bank_account_id || body.received_bank_account_id || (r.screen_key === 'bank_accounts' && r.entity_id)) {
    const ids = [body.bank_account_id, body.received_bank_account_id, r.screen_key === 'bank_accounts' ? r.entity_id : null].map(Number).filter(Boolean);
    context.banks = await query('SELECT id, bank_name, account_no, branch_id FROM bank_accounts WHERE id IN (:ids)', { ids });
  }
  res.json({ data: { ...rowOut(r), body, original_body: parseJson(raw.original_body), context, canDecide: canApprove(req.user) && (r.requested_by !== req.user.id || req.user.is_super_admin) } });
});

/** manager edits the draft before (or after) approving it */
const saveBody = async (req, r, body) => {
  const clean = cleanBody(body);
  // the list's amount follows the manager's change (e.g. loan 50,000 -> 45,000)
  await query('UPDATE approval_requests SET body = :b, body_hash = :h, edited = 1, amount = :a WHERE id = :id',
    { b: JSON.stringify(clean), h: bodyHash(r.method, r.path, clean), a: amountOf(r.screen_key, clean), id: r.id });
  audit(req, 'APPROVAL_EDITED', 'approval_requests', r.id, { title: r.title });
};

router.put('/:id', async (req, res) => {
  const r = await loadFor(req, req.params.id);
  assertDecider(req, r);
  if (!['PENDING', 'APPROVED'].includes(r.status)) throw ApiError.conflict(`Request #${r.id} is ${r.status.toLowerCase()} - it cannot be changed`);
  if (!req.body?.body || typeof req.body.body !== 'object') throw ApiError.badRequest('Nothing to save');
  await saveBody(req, r, req.body.body);
  res.json({ ok: true });
});

router.post('/:id/approve', async (req, res) => {
  const r = await loadFor(req, req.params.id);
  assertDecider(req, r);
  if (r.status !== 'PENDING') throw ApiError.conflict(`Request #${r.id} is already ${r.status.toLowerCase()}`);
  if (req.body?.body && typeof req.body.body === 'object') await saveBody(req, r, req.body.body);
  const u = await query("UPDATE approval_requests SET status = 'APPROVED', decided_by = :u, decided_at = NOW(), decision_note = :n WHERE id = :id AND status = 'PENDING'",
    { u: req.user.id, n: String(req.body?.note || '').slice(0, 300) || null, id: r.id });
  if (!u.affectedRows) throw ApiError.conflict('Someone else decided this request just now');
  audit(req, 'APPROVED', 'approval_requests', r.id, { title: r.title });
  res.json({ ok: true });
});

router.post('/:id/reject', async (req, res) => {
  const r = await loadFor(req, req.params.id);
  assertDecider(req, r);
  if (!['PENDING', 'APPROVED'].includes(r.status)) throw ApiError.conflict(`Request #${r.id} is already ${r.status.toLowerCase()}`);
  const note = String(req.body?.note || '').trim();
  if (!note) throw ApiError.badRequest('Write why it is rejected');
  await query("UPDATE approval_requests SET status = 'REJECTED', decided_by = :u, decided_at = NOW(), decision_note = :n WHERE id = :id AND status IN ('PENDING', 'APPROVED')",
    { u: req.user.id, n: note.slice(0, 300), id: r.id });
  audit(req, 'REJECTED', 'approval_requests', r.id, { title: r.title, note });
  res.json({ ok: true });
});

/** the person who asked (or a manager) withdraws a request that is not completed */
router.post('/:id/cancel', async (req, res) => {
  const r = await loadFor(req, req.params.id);
  if (!['PENDING', 'APPROVED'].includes(r.status)) throw ApiError.conflict(`Request #${r.id} is already ${r.status.toLowerCase()}`);
  await query("UPDATE approval_requests SET status = 'CANCELLED', decision_note = COALESCE(decision_note, :n) WHERE id = :id AND status IN ('PENDING', 'APPROVED')",
    { n: `Cancelled by ${req.user.full_name}`, id: r.id });
  audit(req, 'APPROVAL_CANCELLED', 'approval_requests', r.id, { title: r.title });
  res.json({ ok: true });
});

export default router;
