/**
 * Creates the database (if missing), applies schema.sql and then the
 * incremental column changes below. Safe to re-run any number of times.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import { env } from '#config/env.js';

const dir = path.dirname(fileURLToPath(import.meta.url));

/** v2 - parity with the desktop app (mix loans, compound interest, release no, bank reco ...) */
const COLUMNS = [
  ['stock_checks', 'missing', 'TINYINT(1) NOT NULL DEFAULT 0 AFTER remarks'],
  ['loans', 'loan_on', "ENUM('GOLD','SILVER','MIX') NOT NULL DEFAULT 'GOLD' AFTER metal_id"],
  ['loans', 'interest_type', "ENUM('SIMPLE','COMPOUND') NOT NULL DEFAULT 'SIMPLE' AFTER rate_type"],
  ['loans', 'release_no', 'INT NULL AFTER close_date'],
  ['loans', 'released_unable', 'TINYINT(1) NOT NULL DEFAULT 0 AFTER release_no'],
  ['loans', 'gold_rate', 'DECIMAL(12,2) NULL AFTER rate_per_gram'],
  ['loans', 'silver_rate', 'DECIMAL(12,2) NULL AFTER gold_rate'],
  ['loans', 'auction_marked_at', 'DATETIME NULL'],
  ['company', 'proprietor', 'VARCHAR(120) NULL AFTER local_name'],
  ['loan_items', 'metal_id', 'INT NULL AFTER item_id'],
  ['loan_items', 'fine_wt', 'DECIMAL(10,3) NOT NULL DEFAULT 0 AFTER purity'],
  ['loan_transactions', 'approved_by', 'INT NULL'],
  ['loan_transactions', 'release_no', 'INT NULL'],
  ['voucher_entries', 'bank_date', 'DATE NULL'],
  ['voucher_entries', 'reference', 'VARCHAR(80) NULL'],
  ['bank_pledges', 'cash_received', 'DECIMAL(14,2) NOT NULL DEFAULT 0'],
  ['bank_pledges', 'rate_monthly', 'DECIMAL(6,3) NOT NULL DEFAULT 0'],
  ['bank_accounts', 'code', 'VARCHAR(20) NULL'],
  ['customers', 'occupation_place', 'VARCHAR(120) NULL'],
  ['auction_sales', 'sale_date', 'DATE NULL'],
  ['auction_sales', 'sale_voucher_id', 'INT NULL'],
  ['users', 'appearance', 'TEXT NULL'], // per-user look: accent colour, font, text size ...
  // each branch: its own pawn broker licence + up to 5 contact numbers
  ['branches', 'phones', 'JSON NULL AFTER email'],
  ['branches', 'licence_no', 'VARCHAR(60) NULL AFTER phones'],
  ['branches', 'licence_valid_till', 'DATE NULL AFTER licence_no'],
  // interest charged by days (7, 15 ...) instead of whole months
  ['loan_transactions', 'interest_days', 'INT NULL AFTER months_paid'],
  // rate % per month typed for this payment (null = the loan's own rate)
  ['loan_transactions', 'interest_rate_used', 'DECIMAL(12,3) NULL AFTER interest_days'],
  // unit of the typed rate: PM % a month (default) · PA % a year · PD % a day · RD ₹ a day · RM ₹ a month
  ['loan_transactions', 'interest_rate_unit', 'VARCHAR(4) NULL AFTER interest_rate_used'],
  // manager approval: this role's entries on the screen wait as a draft until approved (1 = needs approval)
  ['role_permissions', 'needs_approval', 'TINYINT(1) NOT NULL DEFAULT 1'],
];

const TABLES = `
CREATE TABLE IF NOT EXISTS item_templates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  items JSON NOT NULL,
  created_by INT, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS customer_links (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  token VARCHAR(64) NOT NULL UNIQUE,
  expires_at DATETIME NOT NULL,
  revoked TINYINT(1) NOT NULL DEFAULT 0,
  views INT NOT NULL DEFAULT 0,
  last_viewed_at DATETIME NULL,
  created_by INT, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX ix_cl_customer (customer_id)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS approval_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  branch_id INT NULL,
  screen_key VARCHAR(60) NOT NULL,
  method VARCHAR(8) NOT NULL,
  path VARCHAR(200) NOT NULL,
  entity_id INT NULL,
  title VARCHAR(250) NOT NULL,
  amount DECIMAL(14,2) NULL,
  body JSON NOT NULL,
  original_body JSON NOT NULL,
  body_hash CHAR(40) NOT NULL,
  status ENUM('PENDING','APPROVED','REJECTED','PROCESSING','COMPLETED','CANCELLED') NOT NULL DEFAULT 'PENDING',
  edited TINYINT(1) NOT NULL DEFAULT 0,
  requested_by INT NOT NULL,
  requested_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  decided_by INT NULL,
  decided_at DATETIME NULL,
  decision_note VARCHAR(300) NULL,
  completed_by INT NULL,
  completed_at DATETIME NULL,
  result JSON NULL,
  last_error VARCHAR(500) NULL,
  INDEX ix_ar_status (branch_id, status),
  INDEX ix_ar_user (requested_by, status)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS export_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  branch_id INT NOT NULL,
  export_type VARCHAR(30) NOT NULL,
  from_date DATE, to_date DATE,
  records INT NOT NULL DEFAULT 0,
  created_by INT, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
`;

const run = async () => {
  const conn = await mysql.createConnection({
    host: env.db.host, port: env.db.port, user: env.db.user, password: env.db.password, multipleStatements: true,
  });
  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${env.db.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await conn.query(`USE \`${env.db.database}\``);
  await conn.query(fs.readFileSync(path.join(dir, 'schema.sql'), 'utf8'));
  await conn.query("INSERT IGNORE INTO schema_migrations (version, description) VALUES (1, 'Initial schema')");

  for (const [table, column, ddl] of COLUMNS) {
    const [rows] = await conn.query('SELECT 1 FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ?', [env.db.database, table, column]);
    if (!rows.length) await conn.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${ddl}`);
  }
  await conn.query(TABLES);
  // ID proof names follow the desktop list
  await conn.query("UPDATE customers SET id_proof_type = 'Aadhaar Card' WHERE id_proof_type = 'Aadhaar'");
  await conn.query("UPDATE customers SET id_proof_type = 'PAN Card' WHERE id_proof_type = 'PAN'");
  await conn.query("INSERT IGNORE INTO schema_migrations (version, description) VALUES (2, 'Desktop parity: mix loans, compound interest, release no, bank reco')");
  // auctions: sale is entered after marking (desktop) - existing sales count as sold on the auction date
  await conn.query("UPDATE auction_sales SET sale_date = auction_date WHERE sale_date IS NULL AND sale_amount > 0");
  // MyBook interest mode + the desktop-style default scheme (rate per month, whole months, interest on the loan amount)
  await conn.query("ALTER TABLE schemes MODIFY calc_mode ENUM('DAYS','MONTHS','MYBOOK') NOT NULL DEFAULT 'MYBOOK'");
  const [[mb]] = await conn.query("SELECT COUNT(*) c FROM schemes WHERE calc_mode = 'MYBOOK'");
  if (!mb.c) {
    await conn.query(`INSERT INTO schemes (code, name, metal_id, ltv_percent, rate_type, calc_mode, slab_mode, slabs, min_days, grace_days, tenure_months, description)
      VALUES ('GL000', 'Gold Loan (MyBook)', NULL, 75, 'MONTHLY', 'MYBOOK', 'FROM_LOAN_DATE', '[{"upto_months":null,"rate":1.5}]', 0, 0, 12, 'Rate per month, every started month charged, interest on the loan amount')`);
  }
  await conn.query("INSERT IGNORE INTO schema_migrations (version, description) VALUES (3, 'MyBook interest mode')");
  // branch contact numbers: carry the old single phone into the list
  await conn.query("UPDATE branches SET phones = JSON_ARRAY(phone) WHERE phones IS NULL AND phone IS NOT NULL AND phone <> ''");
  await conn.query("INSERT IGNORE INTO schema_migrations (version, description) VALUES (4, 'Branch licence no and contact numbers')");
  // a typed rate can be ₹ a month (thousands) - widen the column made for % a month
  await conn.query('ALTER TABLE loan_transactions MODIFY interest_rate_used DECIMAL(12,3) NULL');
  // interest type: Flat (SIMPLE) · Compound · Simple interest by exact days on the balance (SIMPLE_DAYS)
  await conn.query("ALTER TABLE loans MODIFY interest_type ENUM('SIMPLE','COMPOUND','SIMPLE_DAYS') NOT NULL DEFAULT 'SIMPLE'");
  // dashboard figures became their own permission: once only, every role that sees the dashboard keeps seeing them
  const [[v5]] = await conn.query('SELECT COUNT(*) c FROM schema_migrations WHERE version = 5');
  if (!v5.c) {
    await conn.query("INSERT IGNORE INTO role_permissions (role_id, screen_key, can_view) SELECT role_id, 'dashboard_figures', 1 FROM role_permissions WHERE screen_key = 'dashboard' AND can_view = 1");
    await conn.query("INSERT IGNORE INTO schema_migrations (version, description) VALUES (5, 'Dashboard figures permission')");
  }
  // manager approval: once only - Branch Manager roles approve (new permission) and their own entries need no approval
  const [[v6]] = await conn.query('SELECT COUNT(*) c FROM schema_migrations WHERE version = 6');
  if (!v6.c) {
    await conn.query("UPDATE role_permissions p JOIN roles r ON r.id = p.role_id SET p.needs_approval = 0 WHERE r.name = 'Branch Manager'");
    await conn.query(`INSERT IGNORE INTO role_permissions (role_id, screen_key, can_view, can_add, can_edit, needs_approval)
      SELECT id, 'approvals', 1, 1, 1, 0 FROM roles WHERE name = 'Branch Manager' AND is_system = 0`);
    await conn.query("INSERT IGNORE INTO schema_migrations (version, description) VALUES (6, 'Manager approval for loan and bank entries')");
  }
  await conn.end();
  console.log(`✔ Database "${env.db.database}" is up to date`);
};

run().catch((err) => {
  console.error('✖ Migration failed:', err.message);
  process.exit(1);
});
