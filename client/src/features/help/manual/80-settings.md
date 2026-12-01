---
title: Settings
group: Settings
screens: s_users, s_system, s_print, s_company, s_audit, s_branches, s_roles
---
# Users & Roles

**Settings → Users & Roles → Users** (User Accounts)
- Search, Show *All / Active / Inactive*, Role filter; tiles Users / Active / Inactive / Roles.
- **New User (Ctrl+N)**: full name, username, password (eye shows it), role, mobile, e-mail, Active, **Branch access** (tick each branch). **Edit User (F2)** - leave the password blank to keep it. **Delete User (Del)**. **Roles & Permissions (F6)**, **Print (F9)**.
- A user who forgot the password: edit → type a new one → Save. **Suggest** fills a strong, easy-to-type password (shown so you can note it); the bar shows Weak / Fair / Good / Strong.
- **Row buttons** ✏ / 🗑 at the end of each user row (you cannot delete yourself).
- **Your own password**: click your name (top right) → **Change password** - current password, new password (with **Suggest**), confirm.
- Three wrong passwords lock that user name for 30 seconds (System Control → Other).

**Settings → Users & Roles → Roles & Permissions**
- Left: the roles with users, menus and status. Under it: users in the role, role name, Active / Inactive, *Can view all branches*.
- Right: the **menu tree** - every menu (Loan, Records, Auction, Bank, Accounts, Reports, Masters, Settings) with a tick for each screen. Tick a menu = all its screens; open the arrow of a screen for *view / add / edit / delete / print / export*.
- **Tick All**, **Clear All**, **Expand All**, **Copy from Role** (start from another role), **New Role (Ctrl+N)**, **Save (F2)**, **Delete Role**.
- Default roles: Super Admin (always everything), Branch Manager (approves), User (counter - every loan and bank entry needs approval), Cashier, Accountant (accounts + counter, entries need approval), Viewer. Add your own (e.g. *Appraiser*).

**Special permissions on this screen**
| Permission / chip | Where | What it does |
|---|---|---|
| **Needs approval** (amber chip) / **No approval** | Next to New Loan, Old Loan Entry, Release, Interest Receipt, Part Payment, Top-up, Re-loan, Edit Loan Record, Pledge to Bank, Bank Accounts | **Needs approval** = this role's entries on that screen wait for a manager (chapter *Manager approval*). Click to switch. A newly ticked screen starts with *Needs approval* |
| **Approve requests (manager approval)** | Loan menu | May open, change, approve and reject other people's requests (Branch Manager by default) |
| **Dashboard figures (top tiles)** | Under *Dashboard* | Shows the two rows of figures on the home page (loans / releases / interest today, open loans, gold in custody, LTV …). Off = the role sees the home page without them |
| **Admin Approval (discount above limit)** | Loan menu | May approve a discount / interest reduction above the limit by typing their login |

Example: Cashier role - New Loan *Needs approval*, Part Payment *No approval*, Dashboard figures off. Priya (cashier) takes interest straight away, her new loans wait for the manager, and her home page shows no shop totals.

> A role change reaches users within a minute (or at their next sign-in).

# System Control
**Settings → System Control** - how the app behaves (same codes as MyBook):

**Settings that change money and where they act**
| Setting (code) | What it changes | Where you see it | Example |
|---|---|---|---|
| Advance interest (AI) | Advance interest on New Loan starts on **None** (off - the default) or **Auto** (on). F6 on New Loan switches it for one loan | New Loan | On → ₹750 taken from a ₹50,000 loan at 18%; Off → customer gets the full ₹50,000 |
| Default interest type (ITYP) | Interest type a new loan starts with: Compound / Flat / Simple (by days) | New Loan, Old Loan | Flat |
| Default interest rate (GROI) | Rate for the *Days interest · info* line and the Calculator's default | Release (info only), Interest Calculator | 1 (% a month) |
| Release: discount without admin (RDAL) | Discount + interest reduction allowed without a manager | Release, Re-loan, Loan Counter | ₹500 - ₹600 off asks for the manager |
| New loan: LTV safe / warning % (LTVS / LTVW) | Colour of the LTV bar; above *warning* the loan asks *Continue?* | New Loan, Re-loan, Top-up | 75 / 85 |
| Allow loan above eligible amount (ALAE) | Lets a loan go above value × scheme LTV | New Loan, Re-loan, Top-up | Off - stopped above eligible |
| Round eligible amount down to (RNDL) | Eligible amount is rounded down to this | New Loan *Eligible*, *Max* | 100 → ₹54,350 becomes ₹54,300 |
| Round interest to (RNDI) | Interest is rounded to this | All interest | 1 |
| Block new loan without today's rate (RATE) | No new loan until today's rate is saved | New Loan | On |
| New loan: old loan warning (months) (NLOM) | Yellow warning when the customer has an older open loan | New Loan | 12 |
| Release: grace days (RGDY) | Days after full months not charged (every scheme; a scheme's own grace days add to it for Exact days / Months schemes) | Release, Part Payment due, Interest Calculator | 3 → 2 months 2 days = 2 months |
| Interest by days: minimum days (IMND) | Fewest days that can be charged by Days | Part Payment, Release, Interest boxes | 7 |
| Months mode: half month up to (days) (RDAY) | Up to this many extra days = ½ month (Months schemes) | Auto interest | 15 |
| Top-up allowed within (days) (TUPD) | Top-up only this many days after the loan date (0 = any time) | Top-up | 3 |
| Allow back-date billing (OEBCBD) | Whether the billing date can be set before today | Every entry screen | No |
| Stop loans for blocked customers (BLKC) | A blocked customer cannot get a new loan | New Loan | On |
| Auction: overdue after (months) (AUOM) | When a loan counts as due for auction | Auction, Interest Calculator, home page tile | 12 |

Groups (same as MyBook): **Loan**, **Bill book**, **Print**, **Payment**, **Messages**, **Home page**, **Employee**, **Other**. Some useful ones:

| Group | Setting (code) | What it does |
|---|---|---|
| Bill book | Manual bill book number (MBLN) | Ask for the hand-written bill book no with every loan (off = not asked) |
| Bill book | Auto manual number (MLNG) | A new loan / re-loan gets the next bill book no by itself (1, 2, 3 …) |
| Bill book | Prefix / digits / starts from (BBPX / BBDG / NBST) | e.g. prefix A, 4 digits → A0001; a separate series for new loans |
| Bill book | Bill book no. on loan receipt (PMBN) | The receipt prints the bill book no instead of the loan no |
| Bill book | Release by bill book no. (RBMLN) | Release opens with the Bill Book No search |
| Print | Print after loan / release / top-up, part payment (PLR …) | Off = only saved, print later from Duplicate Bill |
| Print | Preview before print (LRBP) | Off = straight to the printer |
| Print | Duplicate: preview / DUPLICATE mark / copies (DB..) | How Duplicate Bill reprints |
| Print | Sticker layout (STKL), stickers per row (STKC) | Desktop sticker or your own label fields |
| Messages | WhatsApp: new loan / release / part payment / interest | WhatsApp opens with the message ready after saving |
| Home page | Home: New Loan … Re-loan, Cash in hand, Loans today … | Show / hide each button and tile on the home page |
| Employee | Cut salary for absent days, block same mobile, stop login when left | Salary Sheet and employee rules |
| Other | Login tries / lock seconds, backup warning days, year end reminder | Security and reminders on the home page |

Search (F3), Save Changes (F2), Print settings (F9).

# Printer Setup and Print settings
- **Printer Setup** - paper size and copies for loan bill, receipts, stickers (A4 / thermal), test print.
- **Print settings** - **Loan bill layout** (Branch bill A4 / MyBook pawn ticket), bill language Tamil / English, receipt notes, terms, footer, sticker size and columns. **Label designer** - what is printed on stickers.
  - **Terms & conditions** (page 2 of the loan bill) - filled with the standard 20 Tamil clauses (விதிமுறைகளும் நிபந்தனைகளும்), one clause per line; the bill numbers them 1, 2, 3 … Change them here. Left blank, the standard clauses print again; to print no terms page, switch off *Print terms page*.
  - **Acknowledge card footer** - working hours and holidays. The branch's contact numbers are added as *தொடர்புக்கு: …* by themselves, unless the footer already has a contact line.

# Branches
**Settings → More → Branches** - one row for each shop: code, name, city, **Licence no**, **Contact numbers**, manager, loan prefix, opening cash, status.
- **Add Branch** / click a row to edit. **Branch code**, **Branch name** and **Pawn broker licence no** must be filled.
- **Contact numbers (printed on bill)** - the first box must be filled (main number). **+ Add number** adds another box (up to 5); **✕** removes one. Only digits, spaces and + - ( ); the same number cannot be typed twice.
- The licence number and all contact numbers are printed on the branch's loan bill, pawn ticket, receipts, notices and reports, and shown in the header.
- A red **Not set** in the list means the licence number or contact number is still missing.

# Change Company / Branch
**Settings → Change Company / Branch** - switch the working branch (same as the Branch box in the header).

# User Log and Audit Trail
- **User Log** - sign-ins and sign-outs.
- **Audit Trail** - every save, edit, delete, backup, restore … with user, time and details. Filter by user, action, date.
  - **INTEREST_REDUCED** - a release or re-loan that took less interest than Auto: system figure, interest charged, days, rate and unit. **APPROVAL** - who approved it and the amount.

# Appearance
**Settings → Appearance** - the look of the app. Changes apply at once.
- **Accent colour** - 40 colours in groups (default **Gold Finance** = the sign-in page colours) or **Your own colour** (picker or a code like #1E3A8A). A light colour shows a warning - white text may be hard to read.
- **Font** - 16 Windows fonts (*Nirmala UI* is best with Tamil). **Text size** - Compact to Huge (everything gets bigger).
- **Look & feel** - Theme (Light / Dark / Follow Windows), Main buttons (Theme / Gold / Accent colour), Table rows (Compact / Normal / Comfortable), Zebra rows, Corners, Text weight, Selection colour, Totals colour, Number grouping (1,25,000 or 125,000), Money sign (₹ / Rs. / none).
- **Keep my look on my login** - your look follows you to any counter you sign in on (off = this computer only).
- **Save as shop default** (admin) - new users and computers start with this look; **Use shop default**, **Remove shop default**, **Reset**.

# System Health
**Settings → System Health** (admin) - refreshes every minute.
- **Day End checklist** for the selected branch: today's rate, cash count, packet stickers for new loans, failed SMS, backup in the last 24 hours, last Day End - green *Done* / amber *To do*; click a line to go there.
- **Server** (running for, memory), **Backups** (last backup), **SMS / WhatsApp** (sent, waiting, failed - 7 days), **Database** (tables, rows, size).
- **User activity** - each user's actions, sign-ins, deletes / voids, screens used and last seen (30 days).
