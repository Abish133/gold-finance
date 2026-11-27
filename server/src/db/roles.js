/**
 * Default roles created by the seeds (seed.js, seed-admin.js). One list, so every fresh database gets the same roles.
 *
 * Manager approval (screens in APPROVAL_SCREENS):
 *   - Branch Manager: saves directly, and approves the others ("approvals" screen = Approve requests)
 *   - every other role: entries wait for a manager; the person who asked completes them after approval
 *   - Super Admin is not listed here: never needs approval, approves anyone
 */
import { pool, query, queryOne } from '#config/db.js';
import { SCREENS } from '#config/screens.js';

/* the counter's loan work - New Loan to Release, prints, and the bank screens */
const COUNTER = ['dashboard', 'customers', 'loan_new', 'loan_old', 'loan_list', 'loan_edit', 'loan_interest', 'loan_part_payment', 'loan_topup', 'loan_renewal',
  'loan_release', 'loan_print', 'loan_sticker', 'interest_calculator', 'bank_accounts', 'bank_pledge', 'cash_denomination', 'acc_cashbook', 'stock',
  'reports_loan', 'reports_release', 'reports_collection', 'reports_customer'];

export const ROLE_DEFS = {
  'Branch Manager': {
    description: 'Runs the branch: saves without approval and approves the others\' requests',
    screens: SCREENS.filter((s) => !['s_roles', 's_backup', 's_year_end', 's_branches'].includes(s.key)).map((s) => s.key),
    actions: 'all', approval: 0,
  },
  User: {
    description: 'Counter user: loan and bank entries wait for manager approval, then the user completes them',
    screens: COUNTER, actions: ['view', 'add', 'edit', 'print'], approval: 1,
  },
  Cashier: {
    description: 'Cashier: loan entries wait for manager approval',
    screens: ['dashboard', 'customers', 'loan_new', 'loan_list', 'loan_interest', 'loan_part_payment', 'loan_topup', 'loan_renewal', 'loan_release', 'loan_print', 'loan_sticker',
      'interest_calculator', 'cash_denomination', 'acc_cashbook', 'stock', 'reports_loan', 'reports_release', 'reports_collection'],
    actions: ['view', 'add', 'print'], approval: 1,
  },
  Accountant: {
    description: 'Accounts and counter work: loan and bank entries wait for manager approval',
    screens: [...new Set([...COUNTER, 'dashboard_figures', 'acc_ledgers', 'acc_voucher', 'acc_ledger_report', 'acc_final', 'day_close', 'salary', 'reports_summary'])],
    actions: 'all', approval: 1,
  },
  Viewer: {
    description: 'Looks only: no entries',
    screens: ['dashboard', 'customers', 'loan_list', 'interest_calculator', 'reports_loan', 'reports_release', 'reports_collection', 'reports_customer'],
    actions: ['view'], approval: 1,
  },
};

/** Creates the roles that do not exist yet (an existing role is never changed - the owner may have edited it). */
export const seedRoles = async () => {
  for (const [name, def] of Object.entries(ROLE_DEFS)) {
    if (await queryOne('SELECT id FROM roles WHERE name = :n', { n: name })) continue;
    const id = (await query('INSERT INTO roles (name, description, all_branches, is_system) VALUES (:n, :d, 0, 0)', { n: name, d: def.description })).insertId;
    const all = def.actions === 'all';
    const has = (a) => all || def.actions.includes(a);
    const rows = def.screens.map((k) => [id, k, 1, +has('add'), +has('edit'), +has('delete'), +has('print'), +(all || has('export')), def.approval]);
    await pool.query('INSERT INTO role_permissions (role_id, screen_key, can_view, can_add, can_edit, can_delete, can_print, can_export, needs_approval) VALUES ?', [rows]);
  }
};
