/**
 * Thin fetch wrapper.
 *  - cookie based auth (httpOnly, set by server)
 *  - sends the currently selected branch in `x-branch-id`
 *  - throws ApiError with server message
 */
const BRANCH_KEY = 'gf.branch';

export const branchStore = {
  get: () => localStorage.getItem(BRANCH_KEY) || '',
  set: (v) => localStorage.setItem(BRANCH_KEY, String(v)),
};

export class ApiError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

/**
 * The entry was not saved: it waits as a draft for a manager (server answered 202, see Approvals).
 * Screens catch it with isQueued(e) and clear the form; a global toast (AppLayout) tells the user.
 */
export class ApprovalQueued extends ApiError {
  constructor(message, approval) {
    super(202, message);
    this.queued = true;
    this.approval = approval;
  }
}
export const isQueued = (e) => !!e?.queued;
export const APPROVAL_EVENT = 'gf:approval-queued';

/**
 * Manager correcting a draft in its own screen (Approvals → Open in screen, ?approval=ID):
 * the screen's Save goes to the request instead of the real endpoint - the manager's version is stored and approved
 * (still waiting: approve with the changes; already approved: save the changes). Nothing is saved to the books here;
 * the counter completes it as before. Set by useApprovalDraft, cleared when the screen closes.
 */
let approvalEdit = null;
export const setApprovalEdit = (v) => { approvalEdit = v; };
const strip = (u) => String(u || '').split('?')[0].replace(/\/+$/, '');

let onUnauthorized = () => {};
export const setUnauthorizedHandler = (fn) => { onUnauthorized = fn; };

const toQuery = (params) => {
  if (!params) return '';
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null || v === '') continue;
    qs.append(k, Array.isArray(v) ? v.join(',') : v);
  }
  const s = qs.toString();
  return s ? `?${s}` : '';
};

/** the entries that go through manager approval - while correcting a draft, no other such entry may be saved for real */
const GATED = /^\/(loans(\/old)?|loans\/\d+(\/(interest|part-payment|topup|release|renew))?|bank\/pledges|masters\/bank-accounts(\/\d+)?)$/;

const request = async (method, url, { params, body, signal, raw } = {}) => {
  const ed = approvalEdit;
  if (ed && method !== 'GET' && GATED.test(strip(url)) && !(method === ed.method && strip(url) === strip(ed.apiPath))) {
    throw new ApiError(409, `This would make a different entry than request #${ed.id} (e.g. interest only ↔ with part amount). Reject the request with a note and ask the counter to enter it again.`);
  }
  if (ed && method === ed.method && strip(url) === strip(ed.apiPath) && !(body instanceof FormData)) {
    const clean = { ...(body || {}) };
    delete clean.approval; delete clean.approval_request_id;
    if (ed.status === 'PENDING') await request('POST', `/approvals/${ed.id}/approve`, { body: { body: clean, note: ed.note || 'Corrected by the manager in the entry screen' } });
    else await request('PUT', `/approvals/${ed.id}`, { body: { body: clean } });
    approvalEdit = null;
    const message = ed.status === 'PENDING' ? `Approved request #${ed.id} with your changes` : `Request #${ed.id} updated with your changes`;
    window.dispatchEvent(new CustomEvent(APPROVAL_EVENT, { detail: { message, approval: { id: ed.id }, managerEdit: true } }));
    throw new ApprovalQueued(message, { id: ed.id, managerEdit: true });
  }
  const isForm = body instanceof FormData;
  const res = await fetch(`/api${url}${toQuery(params)}`, {
    method,
    signal,
    credentials: 'include',
    headers: {
      ...(isForm || body === undefined ? {} : { 'Content-Type': 'application/json' }),
      'x-branch-id': branchStore.get(),
    },
    body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
  });
  if (raw) return res;
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && !url.startsWith('/auth/login')) onUnauthorized();
    throw new ApiError(res.status, data?.message || `Request failed (${res.status})`, data?.details);
  }
  if (res.status === 202 && data?.approval) {
    window.dispatchEvent(new CustomEvent(APPROVAL_EVENT, { detail: { message: data.message, approval: data.approval } }));
    throw new ApprovalQueued(data.message, data.approval);
  }
  return data;
};

export const api = {
  get: (url, params, opts) => request('GET', url, { params, ...opts }),
  post: (url, body, opts) => request('POST', url, { body, ...opts }),
  put: (url, body, opts) => request('PUT', url, { body, ...opts }),
  del: (url, opts) => request('DELETE', url, opts),
  upload: (url, file, extra = {}) => {
    const fd = new FormData();
    fd.append('file', file);
    for (const [k, v] of Object.entries(extra)) fd.append(k, v);
    return request('POST', url, { body: fd });
  },
  download: async (url, params, filename) => {
    const res = await request('GET', url, { params, raw: true });
    if (!res.ok) throw new ApiError(res.status, 'Download failed');
    const blob = await res.blob();
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: filename });
    a.click();
    URL.revokeObjectURL(a.href);
  },
};
