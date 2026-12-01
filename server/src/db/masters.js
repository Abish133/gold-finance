/**
 * The shop's own details and the masters every install needs - shared by the seeds (seed.js, seed-client.js).
 * Not business data: no rates, customers, schemes, loans.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from '#config/env.js';
import { pool, query, queryOne } from '#config/db.js';
import { ensureTemplates } from '#services/message.service.js';

/* the shop this install is for - change any of it later in Masters > Company Information and Settings > Branches */
export const COMPANY = {
  name: 'RJM Gold Finance',
  local_name: 'RJM கோல்ட் பைனான்ஸ்',
  licence_no: 'TN-2020260601126',
  address1: 'Door No 5/175C, JM Tower, Pathan Pulli Vilai, Aiyan Vilai Road',
  address2: 'Karungal (PO) - 629157',
  address3: 'Kanyakumari District, Tamil Nadu',
  mobile: '7708734965, 9436118203',
};
export const HEAD_OFFICE = {
  name: 'Head Office - Karungal', city: 'Karungal', pincode: '629157',
  address: 'Door No 5/175C, JM Tower, Pathan Pulli Vilai, Aiyan Vilai Road, Karungal (PO)',
  phones: ['7708950919', '7708734965', '9436118203'],
};

/** The company logo (server/src/db/assets/company-logo.png) copied into the uploads folder; returns its public path. */
export const installLogo = () => {
  const from = path.join(path.dirname(fileURLToPath(import.meta.url)), 'assets', 'company-logo.png');
  if (!fs.existsSync(from)) return null;
  const dir = path.join(path.resolve(env.uploadDir), 'common');
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(from, path.join(dir, 'company-logo.png'));
  return '/uploads/common/company-logo.png';
};

/** Company Information with the logo - the letterhead of every bill, receipt and report. */
export const seedCompany = async () => {
  if (await queryOne('SELECT id FROM company LIMIT 1')) return;
  await query(`INSERT INTO company (name, local_name, licence_no, address1, address2, address3, mobile, logo_path)
    VALUES (:name, :local_name, :licence_no, :address1, :address2, :address3, :mobile, :logo)`, { ...COMPANY, logo: installLogo() });
};

const upsertOne = async (sqlFind, params, sqlInsert) => {
  const row = await queryOne(sqlFind, params);
  if (row) return row.id;
  return (await query(sqlInsert, params)).insertId;
};
const titleCase = (x) => x.toLowerCase().replace(/(^|\s)\w/g, (c) => c.toUpperCase());

const COMMON_GOLD = ['Chain', 'Necklace', 'Haram', 'Bangle', 'Bracelet', 'Ring', 'Earring', 'Stud', 'Jimikki', 'Thali Chain', 'Thali', 'Pendant', 'Anklet', 'Coin', 'Kada', 'Nose Pin', 'Mattal', 'Oddiyanam'];
const COMMON_SILVER = ['Silver Anklet', 'Silver Plate', 'Silver Glass', 'Silver Lamp'];
/* pawn-shop item names in common use (same list as the desktop item master) */
const GOLD_ITEMS = ['ARANAKAYAR', 'ARTICLE', 'BABY BANGLE', 'BABY KAMAL', 'BABY RING', 'BANGLE', 'BARSS', 'BESAR', 'BLACK MANI CHAIN', 'BRACELET', 'CAP', 'CASS', 'CHAIN', 'CHAIN WITH DOLLAR',
  'COINS', 'COVERING CHAIN', 'DILLI CHAIN', 'DILLI MATTAL', 'DISKO KAMAL', 'DISKO MATTAL', 'DOLLAR', 'FAIR RING', 'GULESH', 'GUNDU', 'HARAM', 'JIMIKHI', 'KAMAL', 'KAMAL WITH JIMIKHI',
  'KAMAL WITH THONGLE', 'KINI BOTHU', 'KOLAS', 'LADIES RING', 'LAXSHMI BOTTU', 'MANGA BOTTHU', 'MATTAL', 'MOGATHI', 'MOP', 'NANCOLLA', 'NECKLACE', 'NITHI CHITY', 'RATTAI PATTAI CHAIN', 'RING',
  'SARAD', 'STONE KAMAL', 'STONE KAMAL WITH STONE JIMIKHI', 'STONE KAMAL WITH STONE THONGLE', 'STONE NECKLACE', 'STONE RING', 'TALI', 'TANGOTAM', 'THAYAT', 'VENKY RING', 'WAL SHIP'];
const SILVER_ITEMS = ['ARNA', 'ARNAKAYAR', 'ARTICLE', 'BRACELET', 'CAP', 'CHAIN', 'CHAIN PATTI', 'COINS', 'DEEPAK', 'DOLLAR', 'GULAS', 'KEY CHAIN', 'KINAM', 'KUNGAM BOX', 'MITTI', 'PLATE', 'RING',
  'TAMLAR', 'TANDAI', 'THAT', 'VALAG'];

/** Gold / Silver with purities, items, designations, account heads and message texts. Safe to run again. */
export const seedMasters = async () => {
  /* metals and the rate-board purities: fine (100%) and ornament (92%) */
  const gold = await upsertOne('SELECT id FROM metals WHERE code = :c', { c: 'GOLD' }, "INSERT INTO metals (code, name, local_name) VALUES (:c, 'Gold', 'தங்கம்')");
  const silver = await upsertOne('SELECT id FROM metals WHERE code = :c', { c: 'SILVER' }, "INSERT INTO metals (code, name, local_name) VALUES (:c, 'Silver', 'வெள்ளி')");
  if (!(await queryOne('SELECT id FROM purities LIMIT 1'))) {
    await pool.query('INSERT INTO purities (metal_id, name, purity) VALUES ?', [[[gold, 'Fine Gold', 100], [gold, 'Gold Ornament', 92], [silver, 'Fine Silver', 100], [silver, 'Silver Ornament', 92]]]);
  }

  /* item master */
  const goldCat = await upsertOne('SELECT id FROM item_categories WHERE name = :n', { n: 'Gold Ornaments', m: gold }, 'INSERT INTO item_categories (metal_id, name) VALUES (:m, :n)');
  const silverCat = await upsertOne('SELECT id FROM item_categories WHERE name = :n', { n: 'Silver Articles', m: silver }, 'INSERT INTO item_categories (metal_id, name) VALUES (:m, :n)');
  await pool.query('INSERT IGNORE INTO items (category_id, name) VALUES ?', [[...COMMON_GOLD, ...GOLD_ITEMS.map(titleCase)].map((n) => [goldCat, n])]);
  await pool.query('INSERT IGNORE INTO items (category_id, name) VALUES ?', [[...COMMON_SILVER, ...SILVER_ITEMS.map((x) => (GOLD_ITEMS.includes(x) || x === 'PLATE' ? `Silver ${titleCase(x)}` : titleCase(x)))].map((n) => [silverCat, n])]);

  /* job titles for staff records */
  if (!(await queryOne('SELECT id FROM designations LIMIT 1'))) {
    await pool.query('INSERT INTO designations (name) VALUES ?', [[['Branch Manager'], ['Accountant'], ['Cashier'], ['Appraiser'], ['Field Officer'], ['Office Assistant']]]);
  }

  /* account heads for automatic posting (every loan, receipt and release posts to these) */
  const groups = [
    ['Cash-in-Hand', 'ASSET'], ['Bank Accounts', 'ASSET'], ['Loans & Advances (Asset)', 'ASSET'], ['Current Assets', 'ASSET'], ['Fixed Assets', 'ASSET'],
    ['Capital Account', 'EQUITY'], ['Loans (Liability)', 'LIABILITY'], ['Current Liabilities', 'LIABILITY'],
    ['Direct Income', 'INCOME'], ['Indirect Income', 'INCOME'], ['Direct Expenses', 'EXPENSE'], ['Indirect Expenses', 'EXPENSE'],
  ];
  for (const [name, nature] of groups) await query('INSERT IGNORE INTO ledger_groups (name, nature, is_system) VALUES (:n, :t, 1)', { n: name, t: nature });
  const gid = async (n) => (await queryOne('SELECT id FROM ledger_groups WHERE name = :n', { n })).id;
  const ledgers = [
    ['CASH', 'Cash', 'Cash-in-Hand'], ['LOAN_RECEIVABLE', 'Gold Loans to Customers', 'Loans & Advances (Asset)'],
    ['INTEREST_INCOME', 'Interest Received', 'Direct Income'], ['PENAL_INCOME', 'Penal Interest Received', 'Direct Income'],
    ['DOC_CHARGES', 'Document / Processing Charges', 'Direct Income'], ['OTHER_CHARGES', 'Other Charges Received (Postage etc.)', 'Indirect Income'],
    ['DISCOUNT', 'Discount Allowed', 'Direct Expenses'], ['AUCTION_SURPLUS', 'Auction Surplus Payable', 'Current Liabilities'],
    ['AUCTION_LOSS', 'Auction Loss', 'Indirect Expenses'], ['BANK_BORROWING', 'Bank Gold Loan (Re-pledge)', 'Loans (Liability)'],
    ['BANK_INTEREST', 'Bank Interest Paid', 'Direct Expenses'], ['BANK_CHARGES', 'Bank Charges', 'Indirect Expenses'],
    ['SALARY', 'Salary', 'Indirect Expenses'], ['CAPITAL', 'Capital / Opening Balance', 'Capital Account'],
  ];
  for (const [key, name, grp] of ledgers) await query('INSERT IGNORE INTO ledgers (group_id, name, system_key, is_system) VALUES (:g, :n, :k, 1)', { g: await gid(grp), n: name, k: key });
  for (const name of ['Rent', 'Electricity', 'Telephone & Internet', 'Printing & Stationery', 'Travelling', 'Tea & Refreshments', 'Repairs & Maintenance', 'Miscellaneous Expenses']) {
    if (!(await queryOne('SELECT id FROM ledgers WHERE name = :n', { n: name }))) await query('INSERT INTO ledgers (group_id, name) VALUES (:g, :n)', { g: await gid('Indirect Expenses'), n: name });
  }

  /* SMS / WhatsApp message texts (all off until SMS is set up) */
  await ensureTemplates();
};

/** Current accounting year (April - March). */
export const seedFinancialYear = async (now = new Date()) => {
  if (await queryOne('SELECT id FROM financial_years WHERE is_current = 1')) return;
  const y = now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1;
  await query('INSERT IGNORE INTO financial_years (name, start_date, end_date, is_current) VALUES (:n, :s, :e, 1)',
    { n: `${y}-${String((y + 1) % 100).padStart(2, '0')}`, s: `${y}-04-01`, e: `${y + 1}-03-31` });
};
