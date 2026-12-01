# Gold Finance - User Manual

Step by step guide to every menu, with examples. The same manual is inside the app: **Help → User Manual** (it shows each person the chapters of their role). First time? Start with **Help → Getting Started**.

## Contents


**Start here**

- [Welcome - how this app works](#welcome)
- [First-time setup (owner)](#first-time-setup)
- [Daily routine](#daily-routine)
- [What's new - quick tour](#what-s-new)
- [What changes what - quick reference](#what-changes-what)

**Loan**

- [New Loan](#new-loan-f1)
- [Release Loan](#release-loan-f2)
- [Part Payment & Interest](#part-payment-interest-f5)
- [Top-up Loan and Re-loan](#top-up-loan)
- [Interest Calculator, Old Loan Entry, Edit Loan](#interest-calculator)
- [Loan Details, Stickers, Duplicate Bill](#loan-details-loan-counter)
- [Interest - Auto or Manual](#interest-auto-or-manual)
- [Manager approval (Approvals)](#manager-approval)

**Records**

- [Pledge Book, Customers, Stock](#pledge-book)

**Auction**

- [Auction](#auction-list-notices)

**Bank**

- [Bank (Potali)](#bank-pledging-your-loans-with-a-bank-potali)

**Accounts**

- [Accounts](#accounts)
- [Day Report, Day End, Day Close](#day-report-f7)

**Reports**

- [Reports](#reports)
- [Business Analytics and Advisory](#business-analytics)

**Masters**

- [Masters](#gold-silver-rate)

**Settings**

- [Settings](#users-roles)
- [SMS and WhatsApp](#sms-and-whatsapp)
- [SMS setup with BSNL DLT and BSNL Bulk SMS - step by step](#sms-setup-with-bsnl-dlt-and-bsnl-bulk-sms)
- [Backup, Restore, Start Fresh, Year End, Import](#backup-database)

**Help**

- [Problems and questions](#problems-and-questions)

---

# Welcome

This app runs a gold / silver loan (pawn broker) shop: loans, interest, release, bank pledge (potali), auction, accounts, reports and Tally - for one shop or many branches.

You only need a web browser (Chrome or Edge). Nothing to install on the counter computers.

## 1. Sign in

1. Open the app link your administrator gave you (for example `http://shop-pc:5000`).
2. Type your **username** and **password**. Click the eye icon to see what you typed.
3. Press **Sign In** (Enter).

> Forgot your password? Ask the owner / Branch Manager - they reset it in **Settings → Users & Roles → Users**.

After many wrong passwords (20 within 15 minutes) sign-in is blocked for 15 minutes - this protects the shop.

## 2. The screen

| Part | What it shows |
|---|---|
| **Menu bar** (top) | Loan · Records · Auction · Bank · Accounts · Reports · Masters · Settings · Help · Exit - the same order as MyBook. On the right it shows where you are, e.g. *Loans › Release* |
| **Header** | Company name, A/c year and the selected branch's **licence number** (and its contact numbers on a wide screen) · **Billing date**, **Gold / g**, **Silver / g** (click a rate to update it) · **Search** · **Branch** · full screen, light / dark, 🛡 **approvals** (a number = waiting for you / ready to complete), 🔔 reminders · your name and role |
| **Home page** | Greeting bar (billing date, rate entered, branch, **Approvals** button, cash in hand) · the figures (if your role has *Dashboard figures*) · Quick actions · Today · Reminders |
| **Search box** (Ctrl+K) | Loan no, customer name, mobile, barcode - or a screen name like *release*. With nothing typed it shows your **recent screens** and **recently opened** loans / customers |
| **Body** | The screen you opened. Its dark **title bar** holds the screen's buttons (e.g. **Save F2**) and **⌨ Keys** - all shortcuts of that screen |
| **Counter screens** (New Loan, Release, Part Payment, Top-up, Re-loan, Edit Loan) | Three columns. When a column has more than fits on the screen it **scrolls on its own** (mouse wheel over it) - nothing is cut off. The **total and the Save button stay at the bottom** of the right column all the time; F2 / F10 save from anywhere. Wide tables (items) scroll sideways on small screens. |
| **Bottom bar** | **Today** loans / releases · **this month** · **Book** (open loans, outstanding, gold weight) · **Attention** (overdue, 12 months+, failed SMS) · Online / Offline · your name, branch, licence no and contact numbers · clock. Click a figure to open its screen |

**Billing date** is the working day of the books. It moves to the next day only when you close the day (**Day End**). If it shows a date before today, the previous day is not closed yet.

**Gold rate in red** = today's rate is not entered. New loans need today's rate.

## 3. Panels and small boxes

**Forms and details** open as a panel that slides in from the right (a "drawer").
- Top right: **Full size** (the panel fills the screen - remembered for that panel) and **Close Esc**.
- **Esc** closes it, **F2** saves it (on most forms), **Enter** moves to the next box.
- Changed something and pressed Cancel? The panel asks **Discard changes / Keep editing** first.

**Short questions** (delete?, sign out?, change password, admin approval, bill book no …) open as a **small box in the middle**. Clicking outside does not close it - press a button or Esc.

**After saving** a loan or release, the message at the top right has buttons - **Print** and **Open loan** - for 8 seconds.

## 3a. Tables
- **Row buttons** at the end of a row (✏ edit, 🗑 delete, 📖 ledger …) do the same as the toolbar buttons, for that row.
- The **columns icon** in the table header hides / shows columns (remembered on this computer).
- Words you type in a search box are **marked yellow** in the table.
- Wide tables: the first column stays in place when you scroll sideways.

## 3b. First sign-in of the day
A **Morning briefing** box opens: yesterday's loans, releases, interest and cash; interest built up on open loans; and a **Needs attention today** list (rate not entered, overdue loans, loans close to their gold value, failed SMS, old backup, cash count not tallied). Click a line to go there, or **Start the day**.

## 3c. Phone and tablet
On a narrow screen the menu becomes a **☰ Menu** button (with search and recent screens), tables turn into cards and nothing scrolls sideways.

## 4. Keyboard - the most used keys

| Key | Does |
|---|---|
| F1 | New Loan |
| F2 | Release Loan (on the home screen) · Save (inside a form) |
| F3 | Customers |
| F4 | Day End |
| F5 | Part Payment / Interest |
| F6 | Voucher Entry |
| F7 | Day Report |
| F8 | Duplicate Bill |
| F9 | Sticker / Print |
| Ctrl+K | Search anything - loans, customers, screens |
| Esc | Close / go back |

**Help → Keyboard Shortcuts** lists every key.

## 5. Branches

If you work in more than one branch, the **Branch** box in the header changes branch. Owners can choose **All Branches** to see everything together (entries are always made in one branch).

**Reminders (🔔)** are for the branch in the header - the panel says which (*For Marthandam Branch (MTM)*) and each line gives the amount and loan nos. Two branches can show the same kind of reminder (e.g. loans over 12 months) - the loans and amounts are their own.

**Everything follows the branch you choose:** loans, customers, the billing date, cash, reports, the Auction list, the 🔔 reminders and the Morning briefing. Changing the branch reloads the screen you are on, so a loan, list or date of the old branch never stays on screen - type the loan no again in the new branch. Each branch closes its own day (Day End) and has its own billing date and loan numbers (e.g. HO 1, 2 … · Kottar K1, K2 …).

Every branch has its own **licence number** and **contact numbers** (1 to 5). Point the mouse at the Branch box to see them; the list in the box also shows each branch's licence number. Bills, receipts, notices and printed reports use the numbers of the branch - see *First-time setup, Step 2*.

## 6. Who can see what

Your **role** decides which menus you see. A cashier does not see accounts or settings, a viewer can only look. The chapters of this manual shown to you follow your role.

| Role | Usually does |
|---|---|
| Super Admin (owner) | Everything, all branches, settings, users, year end; never needs approval |
| Branch Manager | Counter + **approves** other people's entries (Approvals) and discounts + day end + auction + masters of the branch |
| User | The whole counter: new loan, old loan entry, interest, part payment, top-up, re-loan, release, edit loan record, bank accounts, pledge to bank, customers, stock, reports. **Every entry waits for the manager**, then the user completes it. Cannot delete or approve |
| Cashier | Loans, part payment, release, re-loan, top-up, stickers, cash count. Entries **wait for the manager** where the role *Needs approval*, then the cashier completes them |
| Accountant | Vouchers, cash book, ledgers, final accounts, salary, day close **plus the same counter screens as the User** - loan and bank entries wait for the manager, then the accountant completes them |
| Viewer | Look up loans, customers and reports only |

What each role may do - and which screens need approval - is set in **Settings → Users & Roles → Roles & Permissions**.

## 7. Where to start

- **Owner, first time:** open **Help → Getting Started** and do the 12 steps.
- **Everyone, every day:** read the chapter **Daily routine**.

---

# First-time setup

Do this **once**, before the shop starts real work. The same list is in **Help → Getting Started**, where each step ticks itself when it is done.

Sign in as the owner (Super Admin). The first sign-in on a new install opens Getting Started by itself.

## Step 1 - Company details
**Masters → Company Information**
1. Company name, address lines 1-3, mobile, phone, e-mail.
2. Pawn-broker **licence number** - the company default. Each branch has its own licence number (Step 2), and the bill prints the branch's number.
3. Logo (optional) - click the logo box and choose an image.
4. **Save (F2)**.

Example: *RJM Gold Finance, Door No 5/175C, JM Tower, Pathan Pulli Vilai, Aiyan Vilai Road, Karungal (PO) - 629157, Kanyakumari District, mobile 7708734965, 9436118203, Licence TN-2020260601126* - with the RJM logo.

## Step 2 - Branch and opening cash
**Settings → More → Branches**
1. Edit **Head Office** - code (HO), name, address.
2. **Pawn broker licence no** - must be filled. Printed on every bill of this branch. *Licence valid till* is optional.
3. **Contact numbers** - the first number must be filled; it is the main number. Press **+ Add number** for more (up to 5 in all) and **✕** to remove one. All of them are printed on the bill.
4. **Loan prefix** - letters before the loan number (leave blank for 1, 2, 3 …; "K" gives K1, K2 …).
5. **Opening cash** - the money in the drawer before the first entry. Example ₹2,00,000.
6. Add another branch for every other shop - each with its own licence number and contact numbers.

Example: *HO · Head Office · Licence TN-NGL-0421 · 94430 12345, 04652 231122.*

The branch list shows **Licence no** and **Contact numbers** for every branch; a red **Not set** means it still has to be filled.

## Step 3 - Today's rate
**Masters → Gold / Silver Rate** - see the chapter *Gold / Silver Rate*. Do it every morning.

## Step 4 - Interest rate (scheme)
**Masters → Loan Schemes** - open **GL000 · Gold Loan (MyBook)**:
- Rate per month (example **1.5**), LTV % (example **75**), tenure 12 months.
- "Calculate by: MyBook" = every started month is charged, interest on the loan amount, compound every 12 months (or flat), exactly like MyBook.

The other schemes (GL001, GL002 …) are slab schemes for the printed slab table; keep them or switch them off.

## Step 5 - Items
**Masters → Items** - 88 common names are already there. Add your own (for example *Kasu Malai*).

## Step 6 - Staff logins
**Settings → Users & Roles → Users → Add User**
1. Full name, username, password (the eye shows it), mobile.
2. Role - Branch Manager / User / Cashier / Accountant / Viewer (User = counter staff whose entries wait for manager approval).
3. Tick the branches the person works in. Active on. **Save**.

## Step 7 - Printer and bill
**Settings → Printer Setup** (paper, copies) and **Settings → More → Print settings**:
- Loan bill layout: **Branch bill (A4)** or **MyBook pawn ticket**.
- Bill language Tamil / English, receipt notes and terms.

Give a test loan later and print it to check.

## Step 8 - Bank accounts (optional)
**Bank → Bank Accounts → New Bank (Ctrl+N)** - name, branch, account no, IFSC, *Used for*: Potali (bank pledge), Online / Card / Cheque, or Both.

## Step 9 - SMS (optional)
See the chapter *SMS and WhatsApp*.

## Step 10 - Backup
**Settings → Backup Database → Auto Backup** - on, 21:00, keep 30. Take one **Full Backup Now** and keep it on a pen drive.

## Step 11 - Old paper loans (optional)
Enter the loans you already have with **Loan → Old Loan Entry** (chapter *Old Loan Entry*). They do not change today's cash.

## Step 12 - First loan
**Loan → New Loan (F1)** - chapter *New Loan*. Check the bill, then the **Day Report (F7)**.

> Practised with dummy entries? **Settings → Start Fresh** removes them (loans, receipts, vouchers …) and keeps your company, users, items and rates.

---

# Daily routine

## Morning (Branch Manager / owner)
1. **Sign in.** Look at the header: **Billing date** should be today. If it shows an older date, yesterday was not closed - do **Day End** for that day first (Settings → Day End).
2. **Enter today's rate** - Masters → Gold / Silver Rate → type the fine (100%) gold and silver rate → **Auto from 100% Rate** → **Save Today's Rate (F2)**. The header rate turns from red to normal.
3. Look at the home screen **Reminders** (loans due, unsettled for 12 months, day not closed) and **Help → Advisory**.
4. **Approvals** (home page button / 🛡 in the header) - approve or correct what the counter sent. Keep an eye on it through the day; the number shows what is waiting.

## During the day (Cashier)
| Customer wants to … | Screen | Key |
|---|---|---|
| Pledge jewels for money | Loan → New Loan | F1 |
| Pay interest only, or part of the loan | Loan → Part Payment | F5 |
| Take the jewels back | Loan → Release Loan | F2 |
| Get more money on the same jewels (within 3 days) | Loan → Top-up Loan | - |
| Close the old loan and take a new one in one step | Loan → Re-loan | - |
| Know how much to pay today | Loan → Interest Calculator, or Release screen (do not save) | - |
| A copy of the bill | Loan → Print → Duplicate Bill | F8 |

Every save prints a receipt if the printer is set. Payments can be split between Cash, UPI / online, card and cheque.

**When the screen says *Sent for manager approval***: nothing is saved yet - do not pay or hand over jewels. Ask the customer to wait, then **Approvals → Approved - to complete → Complete** once the manager approves; the receipt prints and you take / give the money. Example: new loan for ₹50,000 → manager approves → **Complete** → bill prints → pay ₹49,250.

## Expenses (Accountant / Manager)
Rent, salary, electricity, tea … → **Accounts → Voucher Entry (F6)** → Payment.

## Evening (Branch Manager)
1. **Approvals** - nothing should be left *Approved - to complete* (complete it or reject it); entries still waiting are not in today's cash.
2. **Count the cash** - Accounts → Cash Denomination - type the number of each note and coin. The app compares it with "cash should be in drawer".
3. **Day Report (F7)** - check the totals.
4. **Day End (F4)** → **Close Day & Move to next date (F10)**. The billing date moves to tomorrow and that day is locked.
5. Backup runs by itself at night (Settings → Backup Database). Once a week copy the latest file to a pen drive.

## Month end / year end
- Reports → Loan & Release Summary, Accounts → Final Accounts (Profit & Loss, Balance Sheet).
- Once a year after 31 March: **Settings → Year End Process** (owner).

---

# What's new

A short tour of the newer parts of the app. Each line says where to find it; the chapters after this one explain the details.

## Latest: manager approval, simpler loan entry, prints
| What | Where | What it does |
|---|---|---|
| **Manager approval** | Loan → Approvals, 🛡 in the header, **Approvals** button on the home page | Entries of roles that *Need approval* wait as a draft; the manager checks, corrects, approves or rejects; the counter completes it and the receipt prints - chapter *Manager approval* |
| **Checked when sent** | Every screen that needs approval | A wrong entry (top-up too late, above eligible, day closed …) is refused at once with the reason - no request is made |
| **Open in screen** | Approvals → open a request | The manager corrects the request in the same screen it was made on (all calculations), Save = approve with the changes |
| **NEW / EDIT / DELETE / RELEASE / RECEIPT tags** | Approvals list | Shows at a glance what each request does; edits show *now → after approval* |
| **Needs approval per screen** | Settings → Roles & Permissions | Amber *Needs approval* chip on each screen of a role (on by default; off for Branch Manager) |
| **Dashboard figures permission** | Settings → Roles & Permissions → *Dashboard figures (top tiles)* | Show or hide the home page's two rows of totals for a role |
| **Scheme is optional** | New Loan, Old Loan, Re-loan, Loan Counter renew | Starts empty: *No scheme* = the default scheme (GL000); Re-loan keeps the old loan's scheme |
| **Loan rate a year** | New Loan / Old Loan *Loan Int. % P.A.*, Re-loan *New loan Int. % P.A.* | Type 18 for 1.5% a month; the line under it shows the month figure |
| **Simple Interest (by days)** | Interest type on New Loan / Old Loan / Re-loan / Edit Loan, System Control default | Balance × rate × exact days ÷ 365; a part payment lowers the interest from that day |
| **Add interest (₹)** | Loan → Part Payment | Rupees added on top of the months / days interest (e.g. ₹14,960 + 10 = ₹14,970) |
| **Logo and address on every print** | Receipts, reports, estimate, notices, Form D, ID cards | The same letterhead as the loan bill |
| **Loan bill on one page** | Loan bill (A4) | Page 1 always fits one sheet; rate table rows complete and in % a year; jewel shares in whole rupees |
| **What changes what** | Help → User Manual → *What changes what* | Which setting / master changes which figures, and whether old loans change too |

## Branch switch
| What | Where | What it does |
|---|---|---|
| **Copy Previous Rate (F5) always finds the last rate** | Masters → Gold / Silver Rate | Fills today's boxes with the last saved rate of each row - also when that rate was saved for another purity (91.6% → 100% / 92%). Still press Save (F2) |
| **Reminders (🔔) say which branch and which loans** | 🔔 in the header | The panel shows *For Kottar Branch (KTR)*; each reminder gives the amount and loan nos, e.g. *3 loans are open for over 12 months - Rs 1,87,500 (loan no K1, K2, K3)*. *All Branches* adds them up. Click one to open the list |
| **Changing branch reloads the open screen** | Branch box in the header | Auction list, Interest Calculator, Release, Part Payment and every other screen show only the new branch's loans, dates and totals - nothing stays from the old branch |

## Company name and logo everywhere
| What | Where | What it does |
|---|---|---|
| **Sign-in page** shows the company logo and name | Sign in | Taken from Masters → Company Information (logo and name) |
| **Browser tab** shows the company name | Every screen | e.g. *RJM Gold Finance* |
| **Every SMS ends with the company name** | Settings → SMS Settings → Templates | `- {company}` at the end of New loan, Interest, Loan closed and Due reminder; filled from Company Information |

## SMS and WhatsApp
| What | Where | What it does |
|---|---|---|
| **SMS setup guide for BSNL DLT and BSNL Bulk SMS** | Help → User Manual → *SMS setup with BSNL DLT and BSNL Bulk SMS* | Every click on ucc-bsnl.co.in (headers, templates, PE-TM chain), bulksms.bsnl.in (Template Details, Instant SMS test, API Details) and in SMS Settings, with a full example and a checklist |
| **DLT template id** in the SMS link | Settings → SMS Settings → Auto SMS Rules, Templates | `{template_id}` in the provider link sends each SMS with its DLT template id (BSNL / any DLT). A message with no id is marked FAILED with the reason |
| **Failure text** | Settings → SMS Settings → Auto SMS Rules | Words in the provider's answer that mean "not sent" - such SMS are marked FAILED and retried |
| WhatsApp after saving | Settings → System Control → Messages | The message now starts with the shop name, shows whole rupees and says *for 15 days* when interest was taken by days |

## Every screen
| What | Where | What it does |
|---|---|---|
| **Morning briefing** | Opens by itself on your first sign-in of the day | Yesterday's figures, interest built up, and a "Needs attention today" list - click a line to go there |
| **Buttons in the header** | The dark title bar of each screen | Save, Print, Exit … sit on the right of the title. The key is shown as a small badge, e.g. **Save F2** |
| **Keys list** | **⌨ Keys** button in the title bar | Every keyboard shortcut of that screen |
| **Row buttons** | End of each table row (Users, Customers, Account Master, Vouchers, Bank …) | ✏ Edit, 🗑 Delete, 📖 Ledger … for that row - same as the toolbar buttons |
| **Columns** | Small columns icon in a table header | Hide / show columns - remembered on this computer |
| **Search highlight** | Any list with a search box | The text you typed is marked in yellow |
| **Search & jump (Ctrl+K)** | Search box in the header | Loans, customers, phone, barcode - and screen names; with nothing typed it shows **recent screens** and **recently opened** loans / customers |
| **Bottom bar** | Bottom of the window | Today · this month · loan book · items needing attention - click any figure to open its screen |
| **Drawers and popups** | Forms and questions | Side panels with **Full size** and **Close Esc** buttons; short questions as a small box in the middle |
| **Phone / tablet** | Narrow screens | ☰ Menu button, tables become cards |
| **Counter screens fit any screen** | New Loan, Release, Part Payment, Top-up, Re-loan, Edit Loan | Each column scrolls when it is full; the total and Save button stay in view at the bottom; weight, purity and value boxes are wide enough for big numbers |

## New screens
| Screen | Menu | Chapter |
|---|---|---|
| **Business Analytics** | Reports → Business Analytics | *Business Analytics and Advisory* |
| **Advisory** | Help → Advisory | *Business Analytics and Advisory* |
| **System Health** | Settings → System Health | *Settings* |
| **Appearance** | Settings → Appearance | *Settings* |

## New helpers
- **Item templates** on New Loan - save "Chain + 2 rings" once, use it again (chapter *New Loan*).
- **Save messages with buttons** - after saving a loan / release the message has **Print** and **Open loan**.
- **Unsaved changes** - a form you changed asks *Discard changes / Keep editing* before it closes.
- **Password suggestion** - Change password and New User have a **Suggest** button and a strength bar.

## Branch licence and contact numbers
| What | Where | What it does |
|---|---|---|
| **Licence no for each branch** | Settings → More → Branches | Must be filled for every branch. Printed on that branch's bills and receipts in place of the company licence |
| **Contact numbers for each branch** | Settings → More → Branches | 1 number must be filled, add more with **+ Add number** (up to 5). All are printed on the bill |
| **Shown on screen** | Header, Branch box, bottom bar, Help → About | The selected branch's licence no and numbers |
| **Shown on paper** | Loan bill, pawn ticket, receipts, notices, estimate, printed reports | The loan's own branch - even when you work in *All Branches* |
| **Customer status link** | The customer's phone | One **Call** button for each number of the branch, and the licence no |

Old branches keep their phone as the first contact number. Fill the licence number of each branch once - until then the company licence is printed.

## Interest by days and one bill for interest + part amount
| What | Where | What it does |
|---|---|---|
| **Interest + part amount on one receipt** | Loan → Part Payment | Fill the interest and the part amount together - one receipt, both lines on it |
| **Interest by Months / Days / Amount** | Loan → Part Payment, *Interest* (F2 changes) | Charge whole months, a number of days (7, 15, 21, 30 or any), or type the amount |
| **Loan bill: terms, photos, contact** | Loan bill (A4) | Terms & conditions page prints by default; customer photo falls back to the customer's record; branch contact numbers on the acknowledge card |
| **Interest Auto or Manual everywhere** | New / Old Loan (advance), Part Payment, Top-up, Release, Re-loan, Loan Counter | One *Interest* box: Auto, or Months / Days / Amount with a rate % - chapter *Interest - Auto or Manual* |
| **Analytics: money flow, metal and branches** | Reports → Business Analytics | Net lent (given − recovered), loan book over time, cash in / out, interest sources, payment modes; gold and silver held by branch, value today, loan used of value, top-up room, branch comparison |
| **Penal interest Auto or Manual** | Loan → Release | Penal (late) interest: Auto, a typed Amount, or None; less than Auto needs the manager's approval with the interest and discount |
| **Interest rate box everywhere** | Every Interest box (incl. advance interest), Part Payment, Interest Calculator → Quote | *Days* shows the rate per day, *Months* per month; type any rate; change the unit and the number converts; *= ₹ a day · ₹ a month* shows what it comes to |
| **Rate in any unit** | Every Interest box (Months / Days) and Part Payment | % / month, % / year, % / day, ₹ / day or ₹ / month - printed on the receipt with its unit |
| **Rate % / month for this payment** | Loan → Part Payment (Months / Days), Release (Days) | Type a rate such as 1.25 instead of the loan's 1.5 - used for that receipt only and printed on it |
| **Charge interest at release** | Loan → Release Loan, *Charge interest* | Full (system) / Days / Amount - e.g. closed after 3 days, charge 7 or 15 days |
| **Approval** | Release | Interest below the system figure counts like a discount - above the limit it needs a manager's password |
| **Minimum days** | Settings → System Control → *Interest by days: minimum days* | Staff cannot charge fewer days than this |

## Optional automations (off until switched on)
In **SMS / WhatsApp → Auto SMS Rules → Automations** (chapter *SMS and WhatsApp*):
- **Daily summary to the owner** by SMS.
- **Birthday wishes** to customers with an open loan.
- **Gold-rate watch** - a reminder when loans come close to the value of their gold.
- **Customer loan-status link** - a view-only page the customer opens on their phone.

---

# What changes what

Before you change a master or a setting, look here: **what it changes**, and whether it changes **only new entries** or **loans already given** too. Each line has an example.

## Rates and masters
| If you change … | It changes | Loans already given? | Example |
|---|---|---|---|
| **Today's gold / silver rate** (Masters → Gold / Silver Rate) | Item value, eligible amount, LTV on New Loan / Re-loan / Top-up; *value today* on Release, Stock Analysis, Bank pledge market value, Advisory *worth less than loan* | Their saved loan, value and eligible amount do **not** change; *value today* screens use the new rate | Gold 7,900 → 8,100: a 10 g 91.6% chain is worth ₹74,200 instead of ₹72,400 |
| **Scheme - rates, LTV, tenure, advance months** | New loans on that scheme | **No** - saved on each loan | GL002 LTV 80 → 85: new loans can get more; old loans keep their eligible amount |
| **Scheme - Calculate by, slab mode, minimum / grace days, penal %** | Auto interest | **Yes** - every open loan on the scheme from today | Minimum days 7 → 15: a loan released after 3 days now pays 15 days |
| **Scheme - Active off** | Not offered for new loans | No - they keep working | Retire GL001 → open GL001 loans run to release |
| **Company Information** (logo, name, address) | Every print heading, SMS / WhatsApp name, sign-in page | Reprints show the new heading | New logo → next Day Report prints it |
| **Branch** (licence no, contact numbers) | That branch's bills, receipts, notices, reports, header | Reprints show the new numbers | New mobile → acknowledge card *தொடர்புக்கு* line changes |
| **Items** (Masters → Items) | Names offered on New Loan | No - each loan keeps the name typed | Rename "Chain" to "Gold Chain" → old bills still say Chain |

## On a loan
| If you change … (Edit Loan Record) | It changes | Example |
|---|---|---|
| **Loan amount / rate** (only before any receipt) | Interest from the loan date, the loan's accounts | ₹50,000 → ₹45,000: interest ₹750 → ₹675 a month |
| **Interest type** | How the whole loan's interest is worked out | Flat → Simple: a part payment now lowers the interest |
| **Due date** | Overdue, penal interest, auction lists | 27/11/2027 → 27/05/2027: overdue six months earlier |
| **Items / weights** | Value, eligible amount, stock weight, bill | Less weight 0.250 → 0.500: net 9.750 g |
| **Customer** | Who the loan belongs to: ledger, SMS, bill | Moved to the husband's account |

## System Control (Settings → System Control)
| If you change … | It changes | Example |
|---|---|---|
| **Default interest type** | The interest type a new loan starts with | Simple (by days) → every new loan starts as Simple |
| **Advance interest** on / off | Whether new loans start with advance interest on Auto | Off → customer gets the full ₹50,000 |
| **LTV safe / warning %** | LTV bar colours; the *Continue?* question | Warning 85 → 80: an 82% loan asks before saving |
| **Allow loan above eligible amount** | Whether a loan may go above value × LTV | On → a ₹56,000 loan on ₹54,300 eligible is allowed |
| **Round eligible amount down to** | Eligible / Max | 1,000 → ₹54,350 shows as ₹54,000 |
| **Release: discount without admin** | When a manager must approve a discount / interest reduction | 500 → 1,000: a ₹700 reduction no longer asks |
| **Release: grace days** | Days not charged after full months - **all open loans** | 3 → released after 2 months 2 days pays 2 months |
| **Interest by days: minimum days** | Fewest days by Days | 7 → nobody can charge 5 days |
| **Top-up allowed within (days)** | Whether a top-up is allowed | 3 → 0: top-up any time |
| **Block new loan without today's rate** | Whether New Loan waits for the rate | Off → loans with yesterday's rate allowed |
| **Print / Messages / Home page** groups | What prints after saving, WhatsApp after saving, which home buttons / tiles show | *Print after release* off → print later from Duplicate Bill |

## People and permissions (Settings → Users & Roles)
| If you change … | It changes | Example |
|---|---|---|
| A screen ticked / not ticked for a role | Whether the role sees the menu and can save there | Untick *Release* for Viewer |
| **Needs approval** chip | Whether the role's entries on that screen wait for a manager | Cashier New Loan → *Needs approval*: every new loan goes to Approvals |
| **Approve requests** | Who may approve | Give it to the Accountant for bank entries |
| **Dashboard figures** | Whether the home page shows the shop's totals to that role | Off for Cashier |
| **Branch access** of a user | Which branches the user can open | Priya: Colachel only |

## Print settings (Settings → Print settings)
| If you change … | It changes | Example |
|---|---|---|
| **Receipt notes** | Lines under the rate table on the loan bill and acknowledge card | *குறைந்தபட்சம் 7 நாள் வட்டி பொருந்தும்.* |
| **Terms & conditions** | Page 2 of the loan bill | Add clause 21 |
| **Acknowledge card footer** | Working hours / holidays on page 3 | *ஞாயிறு விடுமுறை* |
| **Bill language / layout** | Tamil or English; Branch bill (A4) or MyBook pawn ticket | English |

> A change in these settings shows on the **next print** - including reprints of old loans (Duplicate Bill), because the bill is drawn fresh each time.

---

# New Loan (F1)

**Loan → New Loan** - give money against gold / silver jewels and print the loan bill.

Before you start: today's gold / silver rate must be entered (the header rate is not red).

## Step by step
1. **Find the customer** - choose how to search (**Mobile / Name / A/c No / Loan No**), type, press **Enter**, pick the customer.
   - New customer? **F1** (or *New Customer*) - chapter *Customers*. If the mobile number is already used, the form shows who has it - open that customer instead of making a second one.
   - The left panel shows the customer's photo, open loans, interest due today and the last loan. A yellow warning appears if a loan of this customer is open for more than 12 months - ask for interest first.
2. **Loan on** - **Gold**, **Silver** or **Mix** (gold and silver items in one loan).
3. **Add each item** - Item, Pcs, Gross Wt, Less Wt, Purity %, Remark → **Add item** (Enter). Net weight, fine weight and value are worked out. ✕ on a row removes it, clicking a row edits it.
   - **Templates ▾** - save jewels that often come together (e.g. *Chain + 2 rings*) and fill them in one go next time. Templates keep names, pcs, metal and purity - never weights.
4. **Scheme (optional)** - leave **No scheme** for the shop's normal rules, or pick a scheme the customer agreed to (e.g. a lower rate with a lower LTV). See *Loan Schemes* in *Masters*.
5. **Loan amount** - type it, or press **Max** for the eligible amount. The **Loan to value** bar turns green / orange / red.
6. **Loan Int. % P.A.** - the loan's rate **a year** (18 = 1.5% a month; the line under it shows *= 1.5% a month*). **Interest type** - Flat, Compound or Simple (by days) - see the table below.
7. **Doc. charges** (if any) and **Advance interest** (F6 switches Auto ↔ None).
8. **Item photo** - Camera, Browse or Old photo.
9. **Save Loan (F2)** → bill book no (if asked) → **Pay customer**: Cash / UPI / Card / Cheque → **Add (Enter)** until Balance is 0 → **Confirm (F2)**.
   - If your role needs approval the entry goes to the manager instead - *Sent for manager approval - request #…*. Do not pay yet; complete it from **Approvals** when it is approved (chapter *Manager approval*).
10. The loan bill prints (page 1 bill, page 2 terms, page 3 acknowledge card). The message has **Print** and **Open loan**.

## Every field explained
| Field | What to enter | What it is used for / what it changes | Example |
|---|---|---|---|
| **Customer** | Search and pick | The loan's owner: name, address and photo on the bill; SMS / WhatsApp go to the customer's mobile; the customer ledger shows the loan | Ravi Kumar, 98765 43210 |
| **Loan on** | Gold / Silver / Mix | Which rate values the items (gold rate or silver rate) and which schemes are offered; Mix lets each item be gold or silver | Gold |
| **Item** | Jewel name (type a new one to add it) | Printed on the bill, sticker and receipts; Stock and Auction lists | Chain |
| **Pcs** | Number of pieces | Bill, stock check, release receipt | 1 |
| **Gross Wt (g)** | Full weight on the scale | Net = Gross − Less | 10.250 |
| **Less Wt (g)** | Stone, wax, hook weight | Taken off the gross | 0.250 |
| **Net Wt** | (worked out) | Fine weight = Net × Purity ÷ 100 → value; total weight on the bill, Stock, Bank pledge weight | 10.000 |
| **Purity %** | Touch of the gold | Fine weight and value; printed on the bill (the rate table says *91.6 தங்கத்திற்கும்…*) | 91.6 |
| **Metal** (Mix only) | Gold / Silver per item | Which rate values that item | Gold |
| **Remark** | Hallmark, damage, seal | Printed beside the item on the bill and release receipt | "Hallmark, small dent" |
| **Value** | (worked out) | Fine weight × today's 100% rate, rounded to ₹100. Total value → **eligible amount** and **LTV** | 9.160 g × 7,900 = ₹72,400 |
| **Scheme (optional)** | Pick one, or **No scheme** | Sets the default rate, LTV, due date, how interest is counted, minimum / grace days, doc charges, advance months, penal rate. No scheme = the default scheme (GL000). The scheme code is printed on the bill | No scheme → GL000 |
| **Loan amount (₹)** | The money given | The loan's principal: interest is worked on it; LTV = amount ÷ value. Above the eligible amount it is stopped (unless allowed in System Control or a MyBook scheme) | 50,000 |
| **Max** | Button | Puts the eligible amount in the box | ₹54,300 |
| **Loan Int. % P.A.** | The rate **a year** | Saved on the loan and used **every month until release** (Part Payment, Release, Interest Calculator, reports, auction dues). Printed on the bill and promissory note | 18 (= 1.5% a month = ₹750 a month on ₹50,000) |
| **Interest type** | Flat / Compound / Simple (by days) | How the interest grows - see *Interest types* below. Printed in Loan Details, Release, Interest Due | Flat |
| **Doc. charges** | Rupees | Taken off the amount paid out; posted to *Document Charges* income | 0 |
| **Advance interest (F6)** | Auto / Months / Days / Amount / None | Interest taken today for the coming period - taken off the amount paid out and counted as **interest already paid** at Part Payment / Release | Auto 1 month = ₹750 |
| **Due date** | (worked out: loan date + scheme tenure; can be changed) | *Settle before* on the bill; after it the loan is **overdue** (reminders, Advisory, penal interest if the scheme has a penal rate, auction lists) | 27/11/2027 |
| **Item photo** | Camera / file / old | On the bill, acknowledge card, release screen, photo report | - |
| **Bill book no** | The paper bill number (if asked) | Search by bill book no; printed beside the loan no; Bill Book Check finds missing / repeated numbers | 1042 |
| **Remarks** | Any note | Loan Details and pledge book | "Brother will release" |
| **Amount to pay customer** | (worked out) | Loan amount − doc charges − advance − other charges. This is the cash / UPI paid out and posted to the day book | ₹49,250 |

## Interest types
| Type | How interest is worked out | Part payment lowers the interest? |
|---|---|---|
| **Flat** | Interest a month × months (every started month, by the scheme's counting) on the loan amount | No - interest stays on the loan amount |
| **Compound** | Like Flat, but each full year's interest is added to the amount for the next year | No |
| **Simple (by days)** | Balance × rate × **exact days** ÷ 365 - whatever the scheme counts by | **Yes** - from the day it is paid |

Example - ₹1,00,000 at 18% a year, ₹50,000 paid back on day 30, released on day 45:
- **Flat**: 2 started months × ₹1,500 = **₹3,000**
- **Simple (by days)**: 30 days on ₹1,00,000 = ₹1,479 + 15 days on ₹50,000 = ₹370 → **₹1,849**

The default for new loans is set in **Settings → System Control → Default interest type**.

## Real-life example
Ravi Kumar S/o Mani Kumar brings a chain. Today's fine gold rate ₹7,900.

| Box | Entry | Result |
|---|---|---|
| Item | Chain, 1 pc, gross 10.250, less 0.250, purity 91.6 | Net 10.000 g, fine 9.160 g, value **₹72,400** |
| Scheme | No scheme (GL000, LTV 75%) | Eligible = 72,400 × 75% = **₹54,300** |
| Loan amount | 50,000 | LTV 69% - green |
| Loan Int. % P.A. | 18 | ₹750 a month |
| Interest type | Flat | |
| Advance interest | Auto (1 month) - it starts on None, press F6 or pick Auto | ₹750 |
| **Pay to customer** | | 50,000 − 750 = **₹49,250** |

Ravi comes back after 3 months 10 days: 4 started months × ₹750 = ₹3,000 − ₹750 advance = **₹2,250 interest** + ₹50,000 = **₹52,250** to release.

## Keys on this screen
| Key | Does |
|---|---|
| F1 | New customer |
| F2 | Save loan |
| F6 | Advance interest Auto ↔ None |
| Ctrl+E | Print a loan estimate for the customer (before saving) |
| Ctrl+N | Clear the screen |
| F5 | Customer ledger |
| Esc | Back to home |

## Good to know
- The loan number comes by itself (header). Old paper loans go in **Old Loan Entry**.
- Changing the **scheme** later in Masters does not change this loan's rate, due date or eligible amount - those are saved on the loan. It does change how its interest is **counted** (see *Masters → Loan Schemes*).
- Made a mistake? **Loan → Edit Loan Record**, or cancel the last entry from **Loan Details** (manager).

---

# Release Loan (F2)

**Loan → Release Loan** - the customer pays the loan amount and interest and takes the jewels back. The loan is closed.

## Step by step
1. **Find loan** - type the loan no and press **Enter** (or scan the sticker barcode). **F3** = search by bill book no.
2. Check the customer (photo, other open loans - **F5** ledger), the items with today's value and the payments already received.
3. Check the **Settlement** on the right and choose how to charge interest (usually **Auto**).
4. **Release Loan (F2)** → **Receive Payment**: Cash / UPI / Card / Cheque → **Add (Enter)** until Balance is 0.
5. **Released by (F6)**: *Customer (self)* or *Other person* (name, mobile, relation / ID).
6. **Confirm Release (F2)**. The **Release Receipt** prints; the loan becomes **Released** and its items leave the stock.
   - If your role needs approval: *Sent for manager approval - request #…*. **Do not give the jewels yet.** Complete it from **Approvals** after the manager approves - then take the money and hand over the jewels.

## Every field explained
| Field | What it is | What it is used for / what it changes | Example |
|---|---|---|---|
| **Release date** | The date of the release (the billing date) | Interest is worked out up to this date; the receipt and day book use it. A closed day cannot be used | 17/11/2026 |
| **Loan amount** | Loan with top-ups | What must be paid back | ₹50,000 |
| **Interest · N months** | The system figure (Auto) | By the scheme's counting (every started month / exact days / half months) and the interest type | 4 months = ₹3,000 |
| **Days interest · info** | For information | Interest by the actual days at the default rate (System Control → *Default interest rate*) - only to compare, never charged | 100 days at 1% a month = ₹1,667 |
| **− Advance interest** | Taken at loan time | Taken off - it was paid early | ₹750 |
| **− Interest already paid** | Interest receipts | Taken off | ₹0 |
| **− Part amount paid** | Loan amount paid back earlier | Taken off the amount to pay | ₹0 |
| **Charge interest** | **Auto** or **Months / Days / Amount** with a rate | How much interest is taken now. Less than Auto = a concession (see below) | Days 7 → ₹175 |
| **Penal (late) interest** | Auto / Amount / None | Extra interest after the due date, from the scheme's *penal rate*. *Not past the due date* = ₹0 | ₹0 |
| **Against ticket / Post / other charge** | Rupees | Added to the total; posted to *Other Charges* | Post ₹30 (notice sent) |
| **Discount** | Rupees | Taken off the total; posted to *Discount*. With any interest reduction, above the limit (System Control → *Release: discount without admin*) it needs a manager | ₹100 |
| **Customer unable to release** | Tick | The customer only signs; the amount is collected later | - |
| **Total to receive** | (worked out) | Loan + interest + penal + charges − advance − paid − discount. Posted to cash / bank in the day book | ₹52,250 |
| **Released by** | Self / other person | Printed on the receipt; kept for the record | Wife, Lakshmi, 98xxxxxx10 |

**Charge interest - which mode?**
- **Auto** (usual) - the system figure.
- **Months** - months from the loan date at the loan's rate or a typed rate, less interest already paid.
- **Days** - type the days or press **7 / 15 / 30**, with the rate (the loan's rate a day, or type yours). Use it when the customer closes early.
- **Amount** - type the interest.
- **Less than Auto** - the line *Less than auto* shows the difference. Together with any discount, above the limit it needs the manager's login (or the manager's approval when your role needs approval). It is written in the Audit Trail (*INTEREST_REDUCED*).

## Real-life examples
Loan ₹50,000 at 18% a year (1.5% a month, ₹750 a month), Flat, advance ₹750 taken.
- **Released after 3 months 10 days** → Interest · 4 months ₹3,000 − advance ₹750 = ₹2,250 → **Total ₹52,250**.
- **Released after 3 days**, shop charges 7 days: *Charge interest* → **Days** → **7** → 750 ÷ 30 × 7 = ₹175. *Less than auto ₹575* (needs the manager when the limit is ₹500).
- **Simple (by days) loan**, ₹1,00,000 at 18%, ₹50,000 part-paid on day 30, released on day 45 → interest **₹1,849** (₹1,479 + ₹370) → total ₹50,000 + ₹1,849 = **₹51,849**.

## Good to know
- Only look, no release? Load the loan, read the total, **New / Clear (Ctrl+N)** - nothing is saved.
- **Loan Details (F7)** shows the whole history of the loan.
- A loan **at the bank** cannot be released until it is released from the bank (Bank → Release from Bank).
- Released by mistake? A manager can cancel the last entry from **Loan Details** the same day.

---

# Part Payment & Interest (F5)

**Loan → Part Payment** - the customer pays interest, pays back part of the loan amount, or **both on one receipt**, and keeps the loan open.

## Step by step
1. Type the **loan no** → **Load** (Enter). The **Interest months** strip shows each month: advance, paid, paying now, due, not yet. *due ₹…* next to *Interest* is what is still owed.
2. **Interest** - choose **Months**, **Days** or **Amount** (F2 changes) - see the table below.
3. **Add interest (₹)** - optional rupees on top of that interest.
4. **Part amount** - optional (F3 goes to the box). Leave it 0 to take interest only.
5. **Payment** - Cash / UPI / Card / Cheque, amount, reference → **Add (F4)** until Balance is 0 (no lines = all cash).
6. **Save & Print Receipt (F10)** or **Save only**.
   - If your role needs approval: *Sent for manager approval - request #…*. Take the money only after you **Complete** it in **Approvals**.

## Every field explained
| Field | What to enter | What it is used for / what it changes | Example |
|---|---|---|---|
| **Interest: Months** | + / −, or *None, 1 month, 3 months, All due* | Interest a month × months. *Paid up to* moves on by the months | 3 months × ₹825 = ₹2,475 |
| **Interest: Days** | Days, or *7 / 15 / 21 / 30* | Interest a month ÷ 30 × days (or the day rate of the unit you pick). A minimum may be set in System Control | 15 days = ₹413 |
| **Interest: Amount** | Rupees | Exactly that interest | ₹500 |
| **Interest rate + unit** | A rate in % / month, % / year, % / day, ₹ / day or ₹ / month | For **this receipt only** (amber box). Printed on the receipt with its unit. The loan keeps its own rate | 1.25% a month instead of 1.5% |
| **Add interest (₹)** | Rupees | Added to the interest above - same receipt, counted as interest received. Does **not** move the paid-up date | Months 8 = ₹14,960 + 10 = **₹14,970** |
| **Part amount** | Rupees paid back | Lowers the **outstanding** (shown *Outstanding ₹55,000 → ₹50,000*). Must be less than the outstanding - to pay everything use Release | ₹5,000 |
| **Total to receive** | (worked out) | Interest + add interest + part amount. The split is shown under it | ₹5,413 |
| **Payment lines** | Mode, amount, reference, bank | How the money came in - posted to cash or the chosen bank account | Cash ₹3,000 + UPI ₹2,413 |
| **Paid up to (after save)** | (worked out) | The date the interest is paid up to - shown on the receipt and used next time | 16/04/2026 |

> **Where the money goes:** interest (and add interest) → *Interest income*; part amount → lowers the loan (*Ashal Jama* in the Day Report). Interest receipts are taken off at Release (*Interest already paid*).

**How the part amount affects later interest** depends on the loan's interest type:
- **Flat / Compound** (MyBook) - interest stays on the **original** loan amount; the part amount is taken off what is owed at release.
- **Simple (by days)** - interest is on the **balance**; it is lower from the day the part amount is paid.

## Real-life examples
Loan ₹55,000 at 18% a year → ₹825 a month, ₹27.50 a day.
- **Months:** 3 months = **₹2,475**.
- **Days:** customer comes after 10 days, the shop takes 15 days = 27.50 × 15 = **₹413**.
- **Typed rate:** 1 month at **1.25% a month** = **₹688** (instead of ₹825).
- **Rupees a day:** 10 days at **₹20 / day** = **₹200**.
- **Both on one bill:** 15 days ₹413 + part amount ₹5,000 = **₹5,413** - one receipt, outstanding ₹50,000.
- **Rounding up with Add interest:** 8 months come to ₹14,960; the customer pays ₹14,970 → *Add interest (₹)* **10** → total **₹14,970**.

## Good to know
- Paying **by months after an earlier payment by days / amount**: the part of the month already paid is taken off (*Less part of a month already paid*), so nothing is charged twice.
- **Who can do what**: a role with only *Interest Receipt* takes interest only (part amount box locked); with only *Part Payment*, the part amount only.
- A **closed** loan, or **All Branches** selected, cannot take an entry - the panel says why (with *Switch to branch*).
- UPI / Bank / Card / Cheque need a bank account of the branch (Bank → Bank Accounts).
- **F5** clears the screen for the next customer. **+ / −** change the months only when you are not typing in a box.

---

# Top-up Loan

**Loan → Top-up Loan** - give extra money on the **same loan number and the same jewels**.

Rules:
- Allowed only **within the top-up days** after the loan date (System Control → *Top-up allowed within (days)*, e.g. 3; 0 = any time). Later → use **Re-loan**.
- **Not** allowed on an Old Loan Entry - use Re-loan.

## Step by step
1. Type the loan no → Enter. The right side shows *Loan amount now*, *Top-up given before*, *Items value today*, *Eligible*.
2. **Top-up amount** - the extra money.
3. **Interest deducted now** - **None** (default), Auto, or Months / Days / Amount.
4. **Give Top-up (F2)** → pay the customer. With approval: *Sent for manager approval* - pay only after you **Complete** it.

## Every field explained
| Field | What it is used for / what it changes | Example |
|---|---|---|
| **Top-up amount** | Added to the loan: *New loan total*. Interest from now is on the new total. Must stay within the eligible amount (unless a MyBook scheme / allowed in System Control) | ₹1,000 → total ₹51,000 |
| **Interest deducted now** | Interest taken from the top-up money (counts as interest paid) | Days 10 = ₹250 |
| **New loan total** | Loan after top-up | ₹51,000 |
| **Interest / month (new total)** | What the loan costs a month from now | ₹765 |
| **Loan to value** | New total ÷ value today | 70.4% |
| **Pay to customer** | Top-up − interest deducted. Posted as cash / bank paid out | ₹1,000 |

Example: loan ₹50,000 given yesterday at 18% a year, value ₹72,400. Customer needs ₹1,000 more → top-up ₹1,000, interest None → **pay ₹1,000**, loan ₹51,000, ₹765 a month.

# Re-loan

**Loan → Re-loan** - close the old loan and make a **new loan** with the same jewels in one step (renewal). Use it when a top-up is too late, or to start a fresh year.

## Step by step
1. Type the **old loan no** → Enter. Top: *Interest · N months*, *Paid before*, *Old loan total*.
2. **New loan amount** - same as the outstanding by default; type more or less.
3. **Scheme (optional)** - empty = the new loan keeps the **old loan's scheme** (shown under the box).
4. **New loan Int. % P.A.** - the new loan's rate a year (starts with the old loan's rate). **Calculation** - Flat / Compound / Simple (by days).
5. **Doc charges**, **Advance interest (F6)** on the new loan, **Interest on old loan** (Auto, or Manual with a rate).
6. Add items (F4) if the customer adds a jewel. Gold is valued at today's gold rate, silver at today's silver rate.
7. The box at the bottom says **Receive from customer** (green) or **Pay to customer**.
8. **Save Re-loan (F2)** → take / give the money → the new loan bill prints. The old loan shows *Re-loaned*. With approval: complete it from **Approvals** first.

## Every field explained
| Field | What it is used for / what it changes | Example |
|---|---|---|
| **Interest on old loan** | Interest to close the old loan (Auto = due + penal). Less than Auto is a concession (manager above the limit) | Auto 8 months ₹14,140 |
| **Old loan total** | Outstanding + interest now | ₹1,16,140 |
| **New loan amount** | The new loan's principal - interest from today is on it | ₹1,00,000 |
| **Scheme (optional)** | Rules of the new loan; empty = same as the old loan | GL002 |
| **New loan Int. % P.A.** | Saved on the new loan, used every month until its release | 18 |
| **Calculation** | Interest type of the new loan | Flat |
| **Doc charges** | Taken off what the customer gets | 0 |
| **Advance interest** | Interest taken now for the new loan's first period | None |
| **Discount** | Taken off what the customer pays | 0 |
| **Receive from / Pay to customer** | New loan − old loan total − doc − advance + discount. Green = the customer pays | Receive ₹16,140 |
| **Bill book no** | The new loan gets the next bill book no when the old one had one | 2 → 3 |

## Real-life example
Beula's loan C7: ₹1,02,000 given 8 months ago, interest due ₹14,140 → old loan total ₹1,16,140. She wants to keep the jewels pledged but pay some money now.
- New loan amount **₹1,00,000**, 18% a year, no advance.
- **Receive from customer** = 1,16,140 − 1,00,000 = **₹16,140**.
- The old loan C7 closes (*Re-loaned*); a new loan (e.g. C35) starts today with ₹1,00,000 at 18%.

---

# Interest Calculator

**Loan → Interest Calculator** - interest due on every open loan up to any date. **Nothing is saved.**

1. **Pledged from / to** - which loans (by pledge date). **Interest up to** - today, or a future date to tell the customer.
2. Filters: Metal, Where (In hand / At bank), Older than (6 / 9 / 12 months), Search (F3).
3. **Calculate (F5)**. Tiles: open loans, loan amount due, interest due, total due, average age.
4. Click a loan - ROI, months, loan amount, part paid, total interest, advance, paid earlier, interest due, total due.
5. **Print Preview (F9)**, **PDF (Ctrl+P)**, **Excel (Ctrl+E)**.

## Quote a customer
**Quote a customer** tab: loan amount, loan date, *Calculate till*.
- **Calculate schemes** - every scheme side by side (days, charged days, rate, interest, total). Tick schemes to compare only those (none ticked = all).
- **Manual quote** - any rate in any unit; shows the interest **by days**, **by full months** and **by started months**.

Example: ₹50,000 from 13/08/2026 to 13/11/2026 (92 days) at **₹20 / day** → by days **₹1,840**, by months 3 × ₹600 = **₹1,800**.

# Old Loan Entry

**Loan → Old Loan Entry** - loans given on paper before you started using the app. They are **opening entries** - today's cash does not change.

## Every field explained
| Field | What it is used for / what it changes | Example |
|---|---|---|
| **Bill book no (required)** | The paper bill number - search, printed on the bill | T1 |
| **Pledge date (F4)** | The original loan date - interest runs from it; due date = pledge date + scheme tenure | 05/01/2025 |
| **Gold / Silver rate (₹/g)** | Rate of that day (filled with today's) - values the items | 7,300 |
| **Items** | Same as New Loan | Chain 10 g, 91.6% |
| **Scheme (optional)** | Same as New Loan - empty = default scheme | No scheme |
| **Loan amount** | The paper loan's amount | ₹12,345 |
| **Loan Int. % P.A.** | The loan's rate a year (1.5% a month = 18) | 18 |
| **Interest type** | Flat / Compound / Simple (by days) | Compound |
| **Advance interest** | Was the first month taken at the time? | Auto 1 month = ₹185 |
| **Till today** panel | Days running and interest due today - to check against the paper | 690 days, ₹4,222 |

**Save Old Loan (F2)**. With approval it waits for the manager (tag **NEW · OLD LOAN**). **Mark Old Loans (Ctrl+M)** turns many normal loans into old-entry loans at once (when moving from another software).

Example: Bill T1, 05/01/2025, chain 10 g 91.6%, ₹12,345, 18% a year compound, advance yes → ₹185 a month, due 05/01/2026.

# Edit Loan Record

**Loan → Edit Loan Record** - correct a saved, open loan.

1. Type the loan no → load.
2. Change items (Insert = add a row), customer (**F4**), amount, rate, interest type, dates, bill book no, remarks, photo.
3. The yellow box lists *what changed* compared with the saved loan.
4. **Save (F2)**, or **Ctrl+Z** to undo your changes.

| Change | What it affects |
|---|---|
| **Loan amount / rate** | Interest from the loan date; the loan's accounts are posted again. **Not allowed after receipts are posted** (interest / part payment). The rate is in the loan's own unit - % a year for loans given now (18), % a month for older loans saved that way (1.5) |
| **Loan date** | Interest start; not allowed after receipts are posted; the day must be open |
| **Items / weights** | Value, eligible amount, stock weight, bill |
| **Customer** | Owner of the loan (must be of the same branch) |
| **Due date** | Overdue date, penal interest, auction lists |
| **Interest type** | How the interest grows from now on (whole loan is recalculated) |

With approval the change waits for the manager (tag **EDIT**) - the manager sees **now → after approval** for every changed field. Every edit is kept in the **Audit Trail**.

---

# Loan Details (Loan Counter)

On the Loan Counter, every action (Interest, Part payment, Top-up, Release, Renew) has the **Interest** box: **Auto** or Manual **Months / Days / Amount** with a rate % (see *Interest - Auto or Manual*). A release or renew for less than Auto asks for the manager's login above the discount limit. When your role needs approval, these actions go to the manager too (chapter *Manager approval*); a renew with the scheme left empty keeps the old loan's scheme.

**Loan → Loan Details** - everything about one loan in one place.

1. Find the loan (loan no / bill book no / customer).
2. Tabs: **Bill** (items, photo), **Interest / Part payment / Top-up / Renew / Release** buttons go to those screens, **History** - every receipt.
3. In **History**, the printer icon reprints that receipt; the undo icon (manager) **cancels the last entry** of the loan (wrong release, wrong receipt) with a reason.
4. **Bill** button prints the loan bill again.

The bill heading shows the **licence number** and **contact numbers of the loan's branch** (set in Settings → More → Branches). Receipts (release, part payment, top-up) and the pawn ticket print the same.

# Every print has the shop's letterhead
Every print starts with the same heading: **logo** on the left, **company name** (red), **Licence No.**, the **address** and **Mobile Number(s)** - like the loan bill and the shop's vouchers.

| Print | Letterhead | Then |
|---|---|---|
| Loan bill and acknowledge card | Full, QR code on the right | Bill details, rate table, jewels, promissory note, receipt |
| Interest / part payment / top-up / release receipt | Full | Receipt lines and amount in words |
| Every report and register (Day Report, Cash Book, Pledge Book, Stock, Auction, Customer Ledger, Bank, Accounts, Interest Due …) | Small | Report title, **Branch**, dates, table |
| Loan estimate, customer / employee details, photo report | Medium | Title |
| Form D register, auction list, post lists, notices | Small / medium | The form or letter |
| Staff ID card | Small logo in the dark band | Card |

**Where it comes from:** logo, name and address - **Masters → Company Information**; licence no and numbers - the branch (**Settings → More → Branches**), else the company's. Change them there and every print follows. Item stickers are too small for a letterhead.

# The loan bill - what each part shows
| Part | Comes from |
|---|---|
| கிளை / போன் (Branch / Phone) | The loan's branch and its main number |
| கஸ்டமர் எண், பெயர், முகவரி | Customer no, name, relation and address (Customers) |
| தேதி, கடன் எண் | Loan date; loan no with the bill book no in brackets, e.g. *7 (1)* |
| கடன் திட்டம், காலக்கெடு, கடன் தொகை | Scheme code, due date, loan amount |
| வட்டி | The loan's rate **% a year** (a monthly loan is shown × 12) |
| Rate table (3 / 6 / 12 / above 12 months, 75% / 80% LTV rows) | The loan's scheme and the schemes with the **same periods** for that metal - one complete row per LTV, rates % a year |
| Notes under the table | Settings → Print settings → *Receipt notes* |
| Jewels table | Items; amount a gram = loan ÷ net weight; each jewel's share in whole rupees (adds up to the loan) |
| Photos | Customer photo (taken with the loan, else the customer record) and item photo |
| Promissory note | Rate % a year, due date, loan amount |
| Page 2 - terms | Print settings → *Terms & conditions* |
| Page 3 - acknowledge card | Same details without amounts + working hours / contact footer |

Page 1 always fits on **one A4 sheet**: with many jewels (or photos) it is printed a little smaller.

# Jewel Packet Sticker (F9)

**Loan → Print → Jewel Packet Sticker** - labels for the jewel packets (loan no, barcode, customer, weight).

1. Choose by date (Today / Yesterday / Week) or loan numbers, **Search (Ctrl+R)**.
2. Tick loans (Ctrl+A all, Ctrl+U none) - "not printed" loans are ticked first.
3. Sheet: A4 (several per page) or thermal (one per label) - set in Printer Setup.
4. **Print (F10)**.

# Duplicate Bill (F8)

**Loan → Print → Duplicate Bill** - print the loan bill again (marked DUPLICATE).

1. Find by date, loan no or customer → **Search (F5)**.
2. Tick the loans (Ctrl+A), options *Include released loans*, *Show bill book no*.
3. **Preview & Print (F10)**.

---

# Interest - Auto or Manual

Every screen that takes interest has the same **Interest** box. The app works out the interest by itself (**Auto**) from the scheme and the loan's rate - or you take it **Manual**, the way you agree with the customer.

| Mode | What it charges |
|---|---|
| **Auto** (green) | What the app works out - the scheme rules (every started month, compound / flat, advance months). Same as before. |
| **Months** | A number of months × interest per month. |
| **Days** | A number of days × the interest of one day (a month ÷ 30, or the day figure of the unit you pick - see *Rate units*), rounded to the rupee. Quick buttons **7 / 15 / 30**. |
| **Amount** | The rupees you type. |
| **None** | No interest (only where that makes sense: advance interest, interest deducted on a top-up, interest with a part amount). |

Manual modes show **amber**. With **Months** and **Days** the box has an **Interest rate** row: a number box and a **unit** list.

- It **follows the mode** until you type: **Months** shows the loan's rate **% / month** (e.g. 1.5), **Days** shows it **% / day** (e.g. 0.05). The small text *loan rate - type to change* means the loan's own rate is used.
- **Type a rate** to charge this entry at your rate - the boxes turn amber and *Use loan rate* appears (click it to go back).
- **Change the unit** any time - the number is converted so the money stays the same (1.2 % / month → 0.04 % / day → 14.4 % / year → ₹20 / day on ₹50,000). Then type your rate in that unit.
- The line under it shows what the rate comes to: **= ₹25.00 a day · ₹750.00 a month**.
- The typed rate and its unit are printed on the receipt (*Interest Rate 0.04% a day*) and shown in Payment history (*10 days at 0.04% a day*). The loan keeps its own rate.

## Rate units
| Unit | Example | A month | A day |
|---|---|---|---|
| **% / month** (the loan's own) | 1.5% on ₹50,000 | ₹750 | ₹25 (month ÷ 30) |
| **% / year** | 18% on ₹50,000 | ₹750 | ₹24.66 (year ÷ 365) |
| **% / day** | 0.05% on ₹50,000 | ₹750 (× 30) | ₹25 |
| **₹ / day** | ₹20 | ₹600 (× 30) | ₹20 |
| **₹ / month** | ₹700 | ₹700 | ₹23.33 (÷ 30) |

When you change the unit, the box first shows the loan's own rate in that unit (1.5% a month = 18% a year = ₹25 a day on ₹50,000); then type your rate. Months use the monthly figure, Days the daily figure. % / year counts a day as 1/365 of the year, so 30 days come to a little less than a month (₹740 against ₹750).

The line at the bottom always shows what will be charged: *Auto · 4 months ₹3,000* or *Manual · 15 days ₹375*, and **Auto would be ₹…** so you can compare.

## How Auto counts the loan's interest - days or months?
The loan's rate is typed per month (or per year). **How the time is counted** comes from the loan's **scheme** (Masters → Loan Schemes → *Calculate by*). New Loan and Re-loan show it in a blue line under the rate, e.g. *ⓘ GL001 counts interest by exact days - a day = yearly rate ÷ 365 · minimum 7 days*.

| Calculate by | Counts | 40 days is charged as |
|---|---|---|
| **MyBook** | every started month is a full month (minimum 1 month) | 2 months |
| **Exact days** | the actual days; a day = yearly rate ÷ 365 (or monthly rate ÷ 30) | 40 days |
| **Months (half / full)** | half and full months - up to 15 extra days (System Control) = ½ month | 1½ months |

*Minimum days* and *grace days* of the scheme are shown on the same line. To charge one receipt differently, use **Manual → Days / Months** in the Interest box.

## Interest types - Flat, Compound, Simple (by days)
Chosen per loan on New Loan / Old Loan / Re-loan (*Interest type*), default in **System Control → Default interest type**.

| Type | Interest is worked on | Time counted | A part payment … |
|---|---|---|---|
| **Flat** | the loan amount | the scheme's way (MyBook: every started month) | does not lower the interest |
| **Compound** | the loan amount + each full year's unpaid interest | the scheme's way | does not lower the interest |
| **Simple (by days)** | the **balance** (loan − part paid) | **exact days** ÷ 365, whatever the scheme says | lowers it **from the day it is paid** |

**Worked example** - ₹1,00,000 at 18% a year, ₹50,000 paid back on day 30, released on day 45:

| Type | Working | Interest |
|---|---|---|
| Flat | 2 started months × ₹1,500 | **₹3,000** |
| Compound | under 12 months - same as Flat | **₹3,000** |
| Simple (by days) | 1,00,000 × 18% × 30 ÷ 365 = 1,479 · 50,000 × 18% × 15 ÷ 365 = 370 | **₹1,849** |

- Same day release on a Simple loan = 0 days = ₹0, unless the scheme has *minimum days* (e.g. 7).
- Paying interest **by Months** on a Simple loan (Part Payment) takes months × one month's interest on today's balance; **Days** gives the exact figure. Release always settles the exact amount.

## The loan's rate is % a year
**Loan Int. % P.A.** (New Loan / Old Loan) and **New loan Int. % P.A.** (Re-loan) take the rate **a year** - 18 means 1.5% a month; the line under the box shows *= 1.5% a month*. A scheme set up in % a month fills the box × 12 (1.5 → 18). Everywhere the loan's interest is worked out it uses this rate; bills and the promissory note print it as % a year. Loans saved earlier in % a month keep working as they were.

## Is interest charged on the advance?
No. **Advance interest is interest paid early.** On a ₹50,000 loan at 1.5% a month with 1 month advance, ₹750 is kept back and the customer gets ₹49,250. The ₹750 counts as **interest already paid** - it is taken off at Part Payment / Release (*− Advance interest*). The loan amount stays ₹50,000 and no interest is charged on the ₹750.

## Two rate boxes on New Loan / Re-loan - are they the same?
No - they do different jobs:

| Box | What it is | Used for |
|---|---|---|
| **Loan Int. % P.A.** (top of the Loan panel) | The **loan's own rate a year**, saved on the loan and printed on the bill | Interest of the loan **every month till release** (Auto everywhere uses it) |
| **Advance rate (only for this advance)** - inside *Advance interest*, with Months / Days | The rate for the **advance taken today** only | The advance deducted now. Nothing else. |
| **Rate for the old loan** - inside *Interest on old loan* (Re-loan) | The rate to settle the **old** loan | The old loan's interest only |

- Until you type in the advance box it **is the loan rate** - it follows the top box live (18% a year = 1.5% a month shows as 0.05% a day) and says *same as Loan Int. % above*.
- Type a different number there **only** when the advance should be at another rate (e.g. 15 days at 0.04% a day). The loan itself keeps the top rate.
- **Use Loan Int. % above** makes it follow the top box again.
- On Release, Part Payment, Top-up and the Loan Counter there is only the Interest box: the loan's rate is already fixed on the loan (shown at the top of the screen); the rate in the box is for that one entry.

## How to - step by step
**A. Charge some days at a daily rate** (customer closes / pays after a few days)
1. In the Interest box press **Days** (Part Payment: F2 until *Days*).
2. Type the days (or press **7 / 15 / 30**). The rate shows the loan's rate per day.
3. To use your own rate, type it in **Interest rate** - e.g. **0.04** with **% / day**.
4. Check the lines: *= ₹… a day*, *10 days × ₹… a day*, and the bold *Manual · 10 days at 0.04% a day ₹…*. Save.

**B. Charge some days at a monthly rate** (the shop thinks in % a month)
1. **Days**, type the days.
2. Change the unit to **% / month** and type the rate - e.g. **1.25**. The days are charged at 1.25% a month ÷ 30 a day.

**C. Charge rupees a day** (fixed amount a day)
1. **Days**, type the days, unit **₹ / day**, type the rupees - e.g. **20**. 10 days = ₹200.

**D. Charge months at a different rate**
1. **Months**, type the months (+ / −). The rate shows the loan's **% / month**.
2. Type your rate (e.g. **1.25**), or pick **% / year** (e.g. 15) or **₹ / month** (e.g. 700).

**E. Take a fixed interest amount** - **Amount**, type the rupees. No rate is needed.

**F. Advance interest at New Loan / Re-loan** - **Advance interest (F6)**: Auto (scheme months), or **Days** / **Months** with any rate and unit (e.g. 15 days at 0.05% a day), **Amount**, or **None**.

**G. Quote before deciding** - **Loan → Interest Calculator → Quote a customer**: *Manual quote* takes any rate and unit and shows the interest **by days**, **by full months** and **by started months** for the dates you set. Use the same mode, rate and unit in the Interest box.

## Where it is
| Screen | Box | Months / Days count from |
|---|---|---|
| **New Loan / Old Loan entry** | *Advance interest (F6)* - F6 switches Auto ↔ None | the coming period |
| **Part Payment** | *Interest* (Months / Days / Amount, rate + unit) - see *Part Payment & Interest* | where the paid interest ends |
| **Top-up** | *Interest deducted now* - **None** by default | where the paid interest ends |
| **Release** | *Charge interest*, and *Penal (late) interest* (Auto / Amount / None) | the loan date (interest already paid is taken off) |
| **Re-loan** | *Interest on old loan* and *Advance interest (F6)* on the new loan | old loan: the loan date · advance: the coming period |
| **Loan Counter** | *Interest* on Interest / Part payment / Top-up / Release / Renew | Interest, Part, Top-up: where paid interest ends · Release, Renew: the loan date |

## Taking less than Auto
- **While the loan stays open** (Part Payment, Top-up, Counter interest): what is not taken now **stays due** - it shows next time and at release. No approval needed.
- **When the loan closes** (Release, Re-loan, Counter release / renew): the difference is a concession. The line *Less than auto* shows it. Together with any discount, above the limit in **System Control → Release: discount without admin** (e.g. ₹500) a manager / admin must type their login (**Admin approval**). When your role needs **manager approval** for that screen, no login is asked - the manager's approval of the request covers it. Every reduction is written in the **Audit Trail** (*INTEREST_REDUCED*: system figure, charged, days, rate).
- **Minimum days** (System Control → *Interest by days: minimum days*): Days cannot go below it.

## By role
| Role | What to know |
|---|---|
| **Cashier** | Leave it on **Auto** unless the shop agreed otherwise. For a short loan use **Days** (7 / 15 / 30) - the rate box switches to % / day by itself; for a special rate type it (and pick the unit the customer agreed). Check the *= ₹ a day · ₹ a month* line before saving. Closing a loan for less than Auto above the limit asks for a manager's login - ask the manager to type it on your screen. |
| **Branch Manager** | Approves reductions (*Admin approval* box: your username and password). Sets **Interest by days: minimum days** and **Release: discount without admin** in **Settings → System Control**. Checks reductions in **Settings → Audit Trail** (action *INTEREST_REDUCED*). |
| **Owner / Super Admin** | Same as Branch Manager, for all branches. Decides which roles may take interest (**Interest Receipt** permission) and part amounts (**Part Payment** permission) in **Users & Roles**. |
| **Accountant** | The accounts show the interest actually taken (interest income = what was received). A reduction is not posted as a discount - it is simply less interest income; only the *Discount* box goes to the discount account. Receipts show the days, rate and unit used. |
| **Viewer** | Payment history (Loan Details, Part Payment) shows the period (*10 days*), the rate (*at 1.25% p.m.*) and *Int + Part* when both were taken on one receipt. |

## Examples
Loan ₹50,000 at 1.5% p.m. → ₹750 a month, ₹25 a day.
- **Release after 3 days**: Auto = ₹750 (1 month). *Days* → **7** → ₹175. *Less than auto ₹575* - needs the manager's login when the limit is ₹500.
- **Re-loan after 4 months at a lower rate**: *Interest on old loan* → *Months* 4, rate **1.2** → 50,000 × 1.2% × 4 = **₹2,400** instead of ₹3,000. The new loan keeps its own rate (Interest % box).
- **New loan, advance for half a month**: *Advance interest* → *Days* **15** → ₹375 instead of ₹750.
- **₹20 a day for 10 days** (special rate): *Days* **10**, unit **₹ / day**, rate **20** → **₹200**.
- **15% a year at release after 196 days** on ₹40,000: *Days* **196**, unit **% / year**, rate **15** → 40,000 × 15% ÷ 365 × 196 = **₹3,222**.
- **Top-up with 10 days' interest deducted**: top-up ₹5,000, *Interest deducted now* → *Days* **10** → ₹250 deducted, ₹4,750 paid out.

---

# Manager approval

Some entries do not save straight away - they wait as a **draft** until a manager checks and approves them. Then the counter **completes** the entry and the receipt prints. This keeps a second pair of eyes on every loan, release, payment and bank change.

**Loan → Approvals**, the 🛡 shield in the header, or the **Approvals** button on the home page (with a count).

## Which entries wait for approval
| Screen | Tag in the Approvals list |
|---|---|
| New Loan | **NEW LOAN** (green) |
| Old Loan Entry | **NEW · OLD LOAN** (green) |
| Release Loan | **RELEASE** (violet) |
| Interest receipt and Part Payment | **RECEIPT** (blue) |
| Top-up Loan | **TOP-UP** (dark) |
| Re-loan | **RE-LOAN** (violet) |
| Edit Loan Record | **EDIT** (amber) |
| Pledge to Bank | **NEW** (green) |
| Bank Accounts - add / edit / delete | **NEW** / **EDIT** / **DELETE** (red) |

Whether a role needs approval is set per screen in **Settings → Users & Roles → Roles & Permissions** - the amber **Needs approval** chip next to the screen (click it → **No approval**).

| Role | Default |
|---|---|
| User, Cashier, Accountant, Viewer and every new role | **Needs approval** |
| Branch Manager | No approval - and can **approve** others (permission *Approve requests (manager approval)*) |
| Super Admin (owner) | Never needs approval; can approve anyone |

> Nobody can approve their **own** request (except the Super Admin) - another manager must do it.

**Who does what - in one line:** the **User / Cashier / Accountant sends** → the **Branch Manager or Super Admin approves** (or corrects, or rejects) → the **same User / Cashier / Accountant completes** it and takes or gives the money. A manager may press Complete too, but normally the person at the counter does.

*Example (Kottar):* **ktr.user** saves a New Loan of ₹20,000 for Ravi → "Sent for manager approval - request #1". **ktr.manager** sees 🛡 1, opens it, checks the jewels and approves. **ktr.user** opens Approvals → *Approved - to complete* → **Complete** → loan K34 saved, bill prints → pays Ravi. ktr.user cannot approve it, and cannot complete it before the manager approves.

## For the counter (staff)

### 1. Enter as usual
Fill the screen and press Save as always. The entry is **checked fully** first - exactly as if it were being saved (dates, today's rate, eligibility, top-up days, loan still open, bill book no not used, payment split …).
- Something wrong → the usual red message (e.g. *Top-up is allowed only within 3 days of the loan date*). Correct it and save again. **No request is made.**
- All correct → a green message: **Sent for manager approval - request #12. Nothing is saved yet.** with an **Open Approvals** button. The screen clears for the next customer.

> Nothing is saved to the books at this point: no loan number, no receipt, no cash entry. Do **not** give or take money yet.

### 2. Wait for the manager
**Approvals → Waiting for approval** shows your requests. The shield 🛡 in the header shows a number when something is ready for you.

### 3. Complete it
When the manager approves, the request moves to **Approved - to complete** (green **Complete** button).
1. Press **Complete** (or open the request → **Complete & print**).
2. The entry is saved **exactly as the manager approved it** - the loan number is given, the receipt / bill prints, WhatsApp opens if set.
3. Now give / take the money.

If the manager **rejected** it, it is in **History** with the reason (e.g. *Wrong weight, check again*). Enter it again correctly.

> Your request is from another branch? The button says **Switch to Kottar Branch** - press it first, then Complete.

## For the manager

### 1. See what is waiting
Home page **Approvals (6)** button or **Loan → Approvals**. Entries are shown **section wise** - New Loan, Release, Part Payment, Re-loan, Pledge to Bank, Bank Accounts … - each with its count and total amount. The chips on top (*All sections · New Loan 1 · Release 1 …*) show one section only.

Each row: request no, the **tag** (NEW LOAN / EDIT / RELEASE …), what it is (*Part payment · Loan C2 · Malar*), who asked and when, amount, status.

### 2. Open a request - every detail
Click the row. The panel shows:
- **The loan** (loan no, customer, loan amount, outstanding now, rate, interest due today, items) or **the customer** for a new loan, the **scheme**, the loans of a bank pledge, photos.
- For **EDIT**: an amber box **now → after approval** - every changed field, old value struck out, new value in bold (e.g. *Loan amount ₹50,000 → ₹45,000*). For **DELETE**: a red box *This record will be DELETED* with the record.
- **Details** - every value that was entered, in boxes you can change.

### 3. Correct it - two ways
| Way | When |
|---|---|
| **Change the boxes in the panel** | A small fix: a remark, a date, one weight, a payment line |
| **Open in screen** | Anything that needs the screen's calculations - amount, months / days of interest, advance interest, items, LTV, payment split |

**Open in screen** opens the same screen the staff used (New Loan, Release, Part Payment …) already filled with the request, under an amber bar *Correcting request #4 from DEMO Cashier*. Change anything - the totals, eligibility, LTV and payment are worked out as usual - then press the screen's **Save**. Instead of saving a new entry it **approves the request with your changes** and returns to Approvals. **Back to Approvals** leaves without changing anything.

> While correcting, the screen will not let you turn the request into a different entry (for example adding a part amount to an interest-only receipt). Reject it and ask the counter to enter it again.

### 4. Approve or reject
- **Approve** (or **Save & approve** after changing boxes). The counter can complete it now.
- **Reject** - write the reason in *Note to the counter* (needed) → **Reject**.
- An approved request can still be changed (Save changes / Open in screen) or rejected until it is completed.

### 5. Complete it yourself (optional)
A manager can press **Complete** too - e.g. when the cashier has gone home.

## Status of a request
| Status | Meaning |
|---|---|
| Waiting for approval | Sent by the counter, not looked at yet |
| Approved - complete it | The manager approved it; nothing is in the books until **Complete** |
| Completing… | Being saved right now |
| Completed | Saved - the loan / receipt / bank record exists (History shows the loan no) |
| Rejected | Not allowed - the note says why |
| Cancelled | The person who asked withdrew it (**Cancel request**) |

If **Complete** fails (something changed in between - e.g. the loan was released at another counter, or the payment lines do not add up), the request stays **Approved** and shows *The last try to complete failed: …*. The manager corrects it and the counter completes again.

## Real-life example
**Morning, Colachel branch.** Malar wants to pay back ₹4,750 of her loan C2.

1. **Cashier Priya** - Loan → Part Payment → loan **C2** → part amount **4,750** → Save only. Message: *Sent for manager approval - request #4*. Priya tells Malar to wait a minute.
2. **Manager Ravi** - the home page shows **Approvals (1)**. He opens it: **RECEIPT · Part payment · Loan C2 · Malar · ₹4,750**. The panel shows the loan: amount ₹19,000, outstanding ₹19,000, interest due ₹5,130.
3. Ravi talks to Malar - she will pay **₹4,000** today, not ₹4,750. He presses **Open in screen** → the Part Payment screen opens with ₹4,750 → he types **4,000**, removes the old cash line → **Save only**. Message: *Approved request #4 with your changes*.
4. **Priya** - 🛡 shows 1 → **Approvals → Approved - to complete** → **Complete**. The receipt for ₹4,000 prints; Priya takes ₹4,000 from Malar. Outstanding now ₹15,000.

**A wrong entry is stopped at once.** Priya tries a top-up of ₹2,500 on loan C3 (given 15 months ago; the shop allows top-up within 3 days). Saving shows *Top-up is allowed only within 3 days of the loan date. Use Re-loan instead.* - no request is made; she uses Re-loan.

## Good to know
- **Discount above the limit**: no admin password is asked at the counter - the manager's approval covers it.
- The same entry sent twice (double click) makes **one** request.
- Everything is in the **Audit Trail**: APPROVAL_REQUESTED, APPROVAL_EDITED, APPROVED, REJECTED, APPROVAL_COMPLETED.
- A request keeps the date it was made with. Correcting it with **Open in screen** in **Part Payment, Top-up or Re-loan** uses today's date (as those screens always do); New Loan, Old Loan and Release keep the request's date.

---

# Pledge Book

**Records → Pledge Book** - the register of all loans.

- Tiles: **Total loans**, **Pending**, **Released**, **In Bank**, **Auctioned**, **Cancelled** - count and amount.
- Each row: loan no, bill book no, loan date, customer, metal, items (e.g. *CHAIN 1* = item and pieces), weights, **loan amount** (the first amount + any top-up), ROI %, advance interest, item value, settle-before date, **status** and release no.
- Status words: **Pending** (open, in the shop), **In Bank** (open, pledged with a bank), **Released** (closed - also an old loan closed by Re-loan), **Auctioned**, **Cancelled**.
- Filters: date range (loan date or release date), metal, loan amount from - to, search (F3). Oldest loans first.
- Double-click a loan for its details. **Print (F9)**, **PDF (Ctrl+P)**, **Excel (Ctrl+E)**, **Refresh (Ctrl+R)**.

Example (one day of the sample data): 4 loans ₹82,500 - Pending 1 (₹3,500), Released 2 (₹54,000: loan 1 ₹51,000 with its ₹1,000 top-up, loan 2 ₹3,000), In Bank 1 (₹25,000).

# Customers (F3)

**Records → Customers** - all customers with their loans.

## Add a customer
1. **New Customer** (on the home screen or here).
2. Fill: title (Mr / Mrs …), **Customer name**, relation (S/o, D/o, W/o, C/o) and **Father / Husband name**, door no, street, area, city, pincode, **Mobile (10 digits)**, alternate mobile, ID proof type and number, nominee.
3. Photos: customer photo (camera / file), ID proof front and back, signature.
4. **Save Customer (F2)**. **Enter** goes to the next box, **Ctrl+N** clears the form.
   - Names are saved in Proper Case.
   - If the mobile number already exists the app shows the matching customers - open that one instead of making a duplicate.

Example: Mr Ravi Kumar S/o Mani Kumar, 5-43 Main Road, Kappiyarai 629157, mobile 98765 43210, Aadhaar Card 1234 5678 9012.

## Customer ledger
Open a customer → **Ledger** - all loans, interest paid, due today. **WhatsApp (Ctrl+W)** opens WhatsApp with the customer's loan details typed in.

**Loan status link** (in the ledger, when switched on - chapter *SMS and WhatsApp*): **Make a link** → **Copy link** or **Send on WhatsApp**. The customer opens it on the phone and sees only their open loans - balance, interest due today, amount to close, settle-before date, last payments. It also shows a **Call** button for each contact number of the branch, and the branch licence number. No address, photo, ID or other customers; view only. The box lists the links working now (made by, works till, opened N times) - **Cancel** stops one at once.

**Row buttons** in the customer list: 👁 details · 📒 ledger · ✏ edit.

## Other
- **Blocked customers** - block a customer who should not get new loans.
- **Merge customers** - two records of the same person → one.

# Stock

**Records → Stock**
- **Stock Check** - scan or type each packet's loan no; the list ticks it. Packets not found can be marked *missing*. *New check* clears the day's scans.
- **Stock Analysis** - value of every open loan at today's rate against the amount due, the margin, and loans "at risk" (margin below System Control % ).
- **Reports → Current Stock Report** - pledged items still with you (in hand and at bank), by age.

# Bill Book Check

**Records → Bill Book Check** - finds missing / repeated loan numbers and bill book numbers in a range.

---

# Auction List & Notices

**Auction → Auction List & Notices** - loans not released for a long time; print notices and the auction list.

1. Dates start from the billing date: **Pledged from** the oldest open loan **to** 12 months before the billing date. **Older than** 6 / 9 / 12 months moves the "to" date.
2. The list shows as soon as the screen opens. Change Metal, Include (in shop + bank / in shop only) or the dates → **Show (F5)**.
3. All loans are ticked - untick what you do not want (Space / click, Ctrl+A, Ctrl+D). "3 LOANS" means the customer has several loans in the list.
4. Notices to customers:
   - **First Notice (F6)** - a **Pre-Auction Notice** for each customer (Ref No FN/loan no): all the customer's ticked loans in one table (loan no, pledge date, loan amount, items, net weight, total), pay within 15 days, *Note: Last Final Notice*.
   - Every notice heading shows the loan's branch **licence number** and **contact numbers**.
   - **Registered Notice (F7)** - set **Auction date and time** (default 15 days after the billing date). An **Auction Notice (Registered Post)** for each customer (Ref No RN/loan no) with the auction date, time and place in a box; postage is added to the loan.
5. Lists: **Auction List (F9)**, **Cert. of Post List (F10)**, **Regd. Post List (F11)**. *Post split amount* breaks the post list into parts.
6. **WhatsApp / SMS (Ctrl+W)** - queues a reminder SMS for the ticked loans (and opens WhatsApp for one loan).

# Auction Release

**Auction → Auction Release** - two steps, like MyBook.

## Step 1 - Due for Auction tab → mark as auctioned
1. Same dates and filters; **Notice** All / Notice sent / Not sent → **Show (F5)**.
2. Tick the loans (Tick by loan no, Tick All, Tick With Notice).
3. **Auction date** → **Mark N Loans as Auctioned (F10)**.
   - "1 of the ticked loans never got a notice. Auction them anyway?" → Yes / No.
   - "Mark 1 loan (Rs 12,345) as AUCTIONED? These loans will be closed. Only an Admin can undo it." → Yes.
4. The loan is closed. No money yet.

## Step 2 - Auctioned tab → enter the sale
1. Click the loan. Type **Sold for (Rs)** and **Sale date**.
2. **Save Sale (F10)** - the money is booked. **Profit / Loss = sold for − loan amount.**
3. Changing a saved sale: **Change Sale (Admin)**. **Remove Sale (Ctrl+R)** takes the sale back. **Undo Auction (Admin)** re-opens the loan - only after the sale is removed.

Example: loan 2 ₹12,345 auctioned 05/11/2026, sold for ₹20,000 → profit **+₹7,655**.

# Auction Report
**Reports → Auction Report** - by A/c year / dates, metal, sold / not sold. Here **profit / loss = sale − total due (loan + interest)**: ₹20,000 − (12,345 + 3,482) = **+₹4,173**.

---

# Bank - pledging your loans with a bank (potali)

When the shop needs money, it pledges customers' jewel packets with a bank as one **bank loan**. Those loans show *At bank* until you release them from the bank.

## Bank Accounts
**Bank → Bank Accounts** - New Bank (Ctrl+N), Edit (F2), Delete (Del), **Bank Pledge Book (F6)**. A ledger (account) is created by itself.

| Field | What it is used for | Example |
|---|---|---|
| **Bank name / branch** | Shown in every bank list, payment mode lists and bank reports | State Bank of India, Colachel |
| **Account name / no, IFSC** | Printed on bank reports; tells accounts apart | 1234500099, SBIN0001234 |
| **Customer ID at bank, phone, address, opened on** | For your record | - |
| **Used for** | **Potali** - offered on Pledge to Bank; **Online / card / cheque** - offered when a customer pays by UPI / card / cheque; **Both** | Both |
| **Active** | Off = not offered any more; history stays | Yes |

With approval (role *Needs approval* on Bank Accounts) adding, editing or deleting a bank waits for the manager (tags **NEW / EDIT / DELETE**); the manager sees the account *now → after approval*.

## Pledge to Bank (Bank Loan)
1. Fill the boxes (below), add the loans, **Save Bank Loan (F2)** → confirm. The loans now show *At bank*. With approval: *Sent for manager approval* - complete it from **Approvals**.

| Field | What it is used for | Example |
|---|---|---|
| **Bank / branch** | Which bank gives the money (only banks *Used for* Potali / Both) | State Bank of India |
| **Bank loan no** | The bank's number - Bank Pledge Book, Release from Bank | DEMO-PL-01 |
| **Date** | Bank interest runs from it | 17/11/2026 |
| **Bank loan amount** | Money borrowed - posted to *Bank borrowings* | ₹40,000 |
| **Interest % / year** (% / month fills itself) | Bank interest at release from bank | 9.5 |
| **Bank charges** | Taken off by the bank - posted to *Bank charges* | ₹250 |
| **Cash received** | Amount − charges - posted to the bank / cash account | ₹39,750 |
| **Amount received in** | Same bank account or cash | Same bank account |
| **Minimum days** | The bank charges at least this many days | 7 |
| **Loans** | Scan / type → **Add Loan (Enter)**, or **Pick from List (F4)**. These loans show *At bank* and cannot be released until released from the bank | C9, C10 |

Tiles: loans added, our loan amount, weight, market value (board rate), bank amount (% of our loan, % of value).

Example: TEST BANK, bank loan 1, ₹30,000 at 12% / year, charges ₹100 → cash received ₹29,900; loans 3 and 4 (₹37,345, 19.990 g).

## Release from Bank
1. Choose the bank → type the **bank loan no** → Enter.
2. Release calculation: days (at least 1), per-day interest, total interest, interest due, **payable to bank**. Type what you actually paid.
3. **Release from Bank (F2)** → confirm. The customer loans are *In hand* again.

Example: same day → 1 day × ₹9.86 = **₹10**, payable ₹30,010 (12.17% a year).

## Bank Pledge Book / Bank Reports
- **Bank Pledge Book** - every bank loan, at bank / released, interest due.
- **Bank Reports** - *Bank Loans Taken*, *Bank Loans Released* (days, interest calc. vs paid, paid % / year, **our interest** earned meanwhile, **our margin**), *Month-wise Summary* (opening, taken, released, interest, closing at bank).

---

# Accounts

Every loan, receipt, release, bank and auction entry is posted to the accounts **by itself** (double entry). You only enter the other money - expenses, income, capital, transfers.

## Voucher Entry (F6)
**Accounts → Voucher Entry**
1. Type: **Payment** (money out - rent, salary, tea), **Receipt** (money in - other income), **Journal** (adjustment, no cash), **Contra** (cash ↔ bank).
2. Date, account (type to search - e.g. *Rent*), amount, Cash or Bank, narration.
3. Journal / Contra: one line per account, debit = credit.
4. **Save Voucher (F10)**. The next voucher no is shown at the top (V. No).
5. The list on the right shows the day's vouchers with the account name, Cash / Bank and Jama / Nave totals. **Auction sale** receipts are listed too (read only - change them in Auction Release). Double-click your own voucher to edit, **Del** to delete (manager). *All Vouchers* lists every voucher.

Example: Jama · Capital · ₹10,000 · Cash · "Capital introduced" → Jama total ₹10,000, cash effect + ₹10,000.

Example: Payment · Rent · ₹8,000 · Cash · "Shop rent November".

> **Interest in the accounts** - every receipt posts the interest actually taken to *Interest income*: Auto or Manual (months, days, typed amount, typed rate). Taking less than Auto at release / re-loan is not a discount entry - it is simply less interest income. Only the **Discount** box is posted to the *Discount* account.

## Account Master
**Accounts → Account Master** - add accounts (ledgers) under a group: Rent, Electricity, Capital A/c (owner), Staff advance …

## Account Ledger, Cash Book / Day Book
- **Account Ledger** - one account between two dates with opening and running balance.
- **Cash Book / Day Book** - every cash entry of the day / period (F4 switches).

## Bank Reconciliation
**Accounts → Bank Reconciliation** - choose the bank account, tick the entries that appear in the bank statement and give the bank date. The bottom shows *as per books*, *not yet in bank*, *should be in bank*.

## Final Accounts
**Accounts → Final Accounts** - **Trial Balance**, **Profit & Loss**, **Balance Sheet** for any dates (F5 show, F9 print, Left / Right = next report).

**Books** - choose how the accounts are grouped (the app remembers your choice):
- **MyBook heads** (default) - the same heads as the Day Report and the desktop app: 1 Girvi, 2 Interest, 4 Document Charges, 5 Ashal Jama (part amounts), 6 Interest Jama, 8 Auction, 9 Potali, 10 Potali Interest, 11 Bank Loan Charges, 13 Old Loan Opening, your own accounts (Capital, Rent …) and Cash in hand.
- **Detailed ledgers** - every account of the books (Gold Loans to Customers, Interest Received, Bank Gold Loan …). The money is the same; part payments are taken off the loan balance and old loans sit in Capital.

Example (one day: loans ₹50,000 + ₹3,000 + re-loan ₹3,500 + top-up ₹1,000, old loans ₹12,345 + ₹25,000, part payment ₹5,000, interest ₹555, bank pledge ₹15,000, auction sale ₹20,000, capital ₹10,000):

| Trial Balance (MyBook heads) | Nave (Dr) | Jama (Cr) |
|---|---|---|
| 1 Girvi | 28,500 | |
| 2 Interest | | 895 |
| 5 Ashal Jama | | 5,000 |
| 6 Interest Jama | | 555 |
| 7 / 14 Capital | | 10,000 |
| 8 Auction | | 7,655 |
| 9 Potali | | 15,000 |
| 11 Bank Loan Charges | 100 | |
| 13 Old Loan Opening | | 37,345 |
| Cash in hand | 47,850 | |
| **Total** | **76,450** | **76,450** |

Profit & Loss: income 895 + 555 = ₹1,450, expenses ₹100, **net profit ₹1,350**. Balance Sheet: ₹76,350 on both sides (Capital 10,000 + profit 1,350 + Ashal Jama + Auction + Potali + Old Loan Opening = Girvi 28,500 + Cash 47,850).

> Cash in hand in the Trial Balance must equal the Day End *Pote Baki* (right tile). If it does not, an entry is missing from the Day Report.

## Tally Export
**Accounts → Tally Export** - send the accounts to Tally / TallyPrime.
- What is sent (like MyBook): each **Day Report row of a closed day** as Payment / Receipt vouchers, **old loan** opening journals, **auction sale** receipts. Close the day (Day End) first.
- **Ledgers tab** - rename each ledger and choose its Tally group to match your Tally company → **Save Ledger Names**. Tally address (localhost : 9000) → **Test Tally**.
- **Send to Tally (F2)** - TallyPrime must be open with *TallyPrime acts as Server* on. **Save XML Files (F6)** - import later in Tally (Gateway → Import Data).
- **Export History** - what was sent and when.

## Cash Denomination
**Accounts → Cash Denomination** (or **F6** on Day Report / Day End) - count the drawer: number of ₹2000, ₹500, ₹200, ₹100 … notes and coins (Enter = next note, F2 = save). The difference with *cash should be in drawer* is shown on Day End.

---

# Day Report (F7)

**Reports → Day Report** (or F7) - the day's money by account, the cash tally and how the money came / went.

| Row | Jama (received) | Nave (paid) |
|---|---|---|
| 1 Girvi (Loan / Release) | loan amount coming back at release | new loans, top-ups |
| 2 Interest | advance interest, interest at release | |
| 4 Document Charges | charges at loan time | |
| 5 Ashal Jama (Part Amount) | part payments | |
| 6 Interest Jama (Part Payment) | interest receipts | |
| 8 Auction | auction sale money | loan closed by auction |
| 9 Potali (Bank Girvi) | bank loan received | bank loan repaid |
| 10 Potali Interest | | interest paid to bank |
| Other accounts | income vouchers | expense vouchers |

**Closing balance (Pote Baki)** = opening + jama − nave. **Cash should be in drawer** = Pote Baki − online / card / cheque received + online paid.

# Day End (F4)

**Settings → Day End** - check and close the billing date.

1. The checks on the right: gold / silver rate entered, cash counted (F6), cash tally, rows to post.
2. **Count Cash (F6)** if not done - the *Cash Count* drawer opens over the report: type the number of ₹2000, ₹500, ₹200 … ₹1 notes / coins (**Enter** = next note), then **Save Count (F2)**. *Difference* shows **Cash Tally** when the drawer matches.
   - Example: Pote Baki ₹47,850 → 95 × ₹500 + 3 × ₹100 + 1 × ₹50 = ₹47,850 → *Cash Tally*.
3. Untick *Print Day Report before closing* if you do not want the print.
4. **Close Day & Move to next date (F10)** → "Everything is OK. Close 10/11/2026 and move to 11/11/2026?" → **Yes, close the day**.
   - *Account posting: N rows will be written* counts the loan-counter rows (Girvi, Interest, Ashal Jama, Interest Jama, Potali, bank charges). Auction sales and your own vouchers are already in the books.
   - If the cash was not counted: "Day End check failed - Cash has not been counted" → **Open Day Report** / **Close the day anyway** / **Go back**.
5. The day is locked, the billing date moves to the next day and **Gold / Silver Rate** opens for the new date.
   - Work goes on in the new date straight away: a customer who comes after Day End (say at 7 pm) is entered on **tomorrow's date**, as in the desktop app. The header, dashboard and every new entry use the billing date.
   - Enter (or copy - **Copy Previous Rate (F5)**) the rate for the new date before giving a new loan.

# Day Close

**Settings → Day Close** - the billing date (OPEN) on top, then the closed days (**Last 60 days / All**): date, status, closed on, by, cash expected, cash in hand (counted), Pote Baki. The top right shows the billing date and how many days were re-opened.
1. Click a day - the panel on the right shows it.
2. **Day Details (F5)** opens the Day Report of that day.
3. **Reopen Day (F3)** - only the last closed day, admin only: type the **reason** (e.g. *wrong release amount*) → Yes. Entries on that day are allowed again.
4. Correct the entry, then **Close Again (F2)** - Day End.

> A backup is taken by itself at every Day End (Backup → history shows *Auto (Day End)*).

> Entries are not allowed on a closed day (System Control → *Lock closed days*). Back-dated entries need the *loan_backdate* permission.

---

# Reports

Interest figures in the reports are the amounts actually received - Auto or Manual. A receipt taken by days or at a typed rate shows it in Loan Details / Payment history (*10 days at ₹20 a day*).

Every report has: date range with quick buttons (Today, This month, Last month, A/c year), filters, tiles with totals, a table, a side panel for the selected row, **Print Preview (F9)**, **PDF (Ctrl+P)**, **Excel (Ctrl+E)** (real .xlsx with totals).

| Report | Menu | Shows |
|---|---|---|
| Day Report | Reports → Day Report (F7) | money by account, cash tally |
| Loan Report | Reports → Loan Reports → Loan Report | loans given between dates, status today, gold / silver / mix totals, advance and charges |
| Release Report | → Release Report | releases: loan amount back, interest, discount, charges, received, reverse % p.m. / year, paid by |
| Loan & Release Item Details | → Loan & Release Item Details | each release with its full interest break-up |
| Part Payment Report | → Part Payment Report | interest and part amounts received before release (grouped by loan) |
| Loan & Release Summary | Reports → Summary | month-wise / day-wise: given, released, auctioned, part paid, **balance** (loan amounts) and **outstanding** (after part payments) |
| Loan & Release Comparison | → Summary | two periods side by side |
| Current Stock Report | Reports → Current Stock Report | pledged items still with you, by age, in hand / at bank |
| Auction Report | Reports → Auction Report | auctioned loans, dues, sale, profit / loss |
| All Reports | Reports → All Reports | 27 more: day-wise loans, maturity, area-wise, scheme-wise, top customers, user activity, bank … |

Example - Loan & Release Summary for 2026-27: opening ₹49,690, November given ₹50,000, released ₹50,000, part paid ₹6,000 → balance ₹49,690, outstanding ₹43,690.

Double-click a month in the Summary to see that month day by day.

---

# Business Analytics

**Reports → Business Analytics** (also from the home screen → *Business overview* tab → *Open*).

## Choose what to see
1. **Period** - *This month, Last month, 3 months, 6 months, A/c year, 12 months*, or type **From** and **To**.
2. **Show by** - *Auto, Day, Week, Month* (Auto picks days up to a month, weeks up to 4 months, months after that).
3. **Metal** - *All, Gold, Silver, Mix*. Every chart follows it, including the rate charts.
4. **Show** loads the figures again (the quick buttons load at once).

## What it shows
**Six headline figures** - loan amount given, recovered, interest collected, new loans, releases, average loan. Each shows the change against the **same number of days just before** (e.g. +12.5% vs before) - green when it is good for the business, red when not.

**Charts** - each card has a **Chart / Table** switch to see the exact numbers:
- *Loan amount given vs recovered* · *Interest collected* · *New loans vs releases* - per day / week / month.
- *Open loans by age* (0-3, 3-6, 6-9, 9-12, over 12 months) - older loans need follow-up.
- *Loan sizes given*, *Open loans by metal*, *Loan amount by scheme*, *by branch* (when you see more than one branch).

**Loan book health** (as on the To date - the interest figures are estimates):
- *Interest built up, not yet paid* · *Expected interest per month* · *Metal value today* (at today's rate) · *Loans close to their value* (loan + interest is 85% or more of the gold value).
- *Average days to release*, *Released before due date*, *New* and *Returning customers*.

**More**
- *Gold rate* and *Silver rate* in the period (separate charts - their prices are too far apart for one).
- *Busiest days of the week* · *Top areas*.
- *Loans to watch* - loans using 75% or more of today's metal value; click to open the loan.
- *Next 30 days* - loans reaching their settle date per day.
- *Cash count differences* - excess / short per counted day.
- *Best customers* - most interest paid and how many released on time.
- *Branch league* - branches side by side (All Branches).
- *Unusual activity* - loans far above the customer's usual, 3 or more loans for one customer in a day, deletes / voids by user, logins before 7 AM or after 10 PM (the last two only for users who may open the User Log).
- *Top 10 customers* by outstanding - click to open the customer.

## Excel with charts
**Excel with charts** (in the title bar) saves one Excel file with sheets *Summary, Trend, Loan book, Insights, Plan & watch, Top customers*. Each table has its chart as a picture beside it.
> Only charts showing as a chart are drawn; a card switched to *Table* goes in as numbers only.

# Advisory

**Help → Advisory** - what to act on today, in order of urgency.
- **Health score** in the title bar: 100, minus 20 for each *Act now*, 10 for each *Soon*, 4 for each *Good to know*. 85+ Healthy, 60+ Needs attention, below that Act now.
- **Act now** (money or work blocked today), **Soon** (this week), **Good to know**. Each point has an **Open** button to the right screen - e.g. *Enter today's gold rate*, *Day End pending*, *loans past due date*, *loans with little margin left*.
- **Largest open exposures** - the top customers with their **share of the loan book**. A warning shows when one customer holds 20% or more.
- **Look deeper** - Business Analytics, System Health, Interest Calculator.

## Money flow (top of the page)
- **Net lent (given − recovered)** - loan amount given minus loan amount recovered in the period. Plus = the book grew, minus = more came back.
- **Loan book (outstanding)** - at the start and end of the period, with the change %. **Recovered vs given** %, **Interest earned / month** (% of the average book).
- **Paid out** (new loans + top-ups), **Received** (loan amount back + interest), **Net cash**, **Interest given up** (below Auto at closing + discounts).
- Charts: **Net lent per period** (above / below the line), **Loan book over time**, **Cash out vs cash in**, **Interest - running total**, **Where the interest came from**, **Interest: Auto and Manual**, **Money received / paid out by payment mode**. Every chart has a Table view, and *Excel with charts* adds a *Money flow* sheet.

## Metal in custody and branches
Choose **All Branches** in the header to compare branches; with one branch selected you see that branch only.
- **Gold held / Silver held** - net weight on open loans, fine (100%) weight, pieces and loans. **Gold in custody (fine)** also in sovereigns (8 g).
- **Gold / Silver loan outstanding** - loan amount on each metal (a gold + silver loan is shared by the value of its items).
- **Metal value today** - fine weight × today's 100% rate (Gold / Silver Rate). **Loan used of value** - loan ÷ value: green *safe*, amber *close to value* (85%+), red *over value* (100%+).
- **Can still lend (top-up room)** - each scheme's LTV on today's value minus the loan.
- **Metal in custody by branch** (table): branch × metal - loans, pcs, gross, net, fine, value, loan, used %, can still lend.
- Charts: **Gold held by branch**, **Silver held by branch**, **Loan vs metal value by branch**, **Branches in this period** (given vs recovered), **Interest by branch**, **Can still lend by branch**, **Lending by metal and branch** (gold / silver / gold + silver given).
- *Excel with charts* adds a **Metal by branch** sheet.

Example: Head Office 119.7 g gold (109.6 g fine) worth ₹8.74L at ₹7,969/g, loan ₹4.28L → 49% used, ₹2.27L can still be lent.

---

# Gold / Silver Rate

**Masters → Gold / Silver Rate** - enter every morning.

1. **Rate date** - today (opens by itself after Day End).
2. Type the **Fine Gold (100%)** and **Fine Silver (100%)** rate in the *Today* column.
3. **Auto from 100% Rate** fills the ornament rows: 92% = fine × 92 / 100.
4. **Copy Previous Rate (F5)** - when the rate has not changed since the last day. It fills every *Today* box with the last saved rate (the grey figure under each row, usually yesterday's). Nothing is saved yet - check the figures, change any that moved, then **Save Today's Rate (F2)**.
   - Example: yesterday Fine Gold 7,974 · Gold Ornament 7,336.08 · Fine Silver 104.15 · Silver Ornament 95.82. Today the market is the same → **F5** → the four boxes show those figures → **F2**. Header shows the rate, new loans are allowed.
   - If the last rate was saved for another purity (e.g. 91.6% from older entries or an import), it is turned into this row's purity through the 100% rate: 91.6% at 7,300 → Fine Gold 7,969.43.
   - No earlier rate at all (first day)? The boxes stay empty - type the rates.
5. **Save Today's Rate (F2)**. Rate card: **Print (F9)** or **PDF (Ctrl+P)**; history chart on the right.

Example: Fine Gold 7,900 → Gold Ornament 92% **7,268**; Fine Silver 100 → Silver Ornament 92.

Item value always uses the fine rate: 10 g at 91.6% = 9.160 g × 7,900 = ₹72,364 → **₹72,400** (nearest ₹100).

# Loan Schemes

**Masters → Loan Schemes** - a scheme is a **ready set of loan rules**: how much can be lent on the gold, the rate, how the time is counted, when the loan falls due. The counter picks a scheme on New Loan / Re-loan (or leaves **No scheme**) and every rule follows.

**When do you need more than one?** When the shop offers different products - e.g. *GL001: 75% of value at 15%–24%* for a customer who wants a lower rate, *GL002: 80% of value at 18%–24%* for one who wants more money, a silver scheme, or a 6-month short scheme. One standard way of lending = the default scheme is enough.

**No scheme** on a loan = the **default scheme**: **GL000**, else the first *MyBook* scheme, else the first active scheme. Its code prints on the bill and shows in reports.

## Every field explained
| Field | What it does | Where it is used | Example |
|---|---|---|---|
| **Scheme code / name** | How the scheme is called | Scheme box on New Loan / Re-loan, *கடன் திட்டம்* on the bill, scheme-wise reports, Interest Calculator | GL002 · Gold Loan 80% |
| **Metal** | Which loans may use it (blank = any) | New Loan offers it only for that metal; the bill's rate table uses the schemes of the loan's metal | Gold |
| **LTV % of rate** | Most that can be lent = item value × LTV % | **Eligible amount** and **Max** on New Loan / Re-loan, LTV bar, the **75% / 80% rows** of the bill's rate table | 80% of ₹72,400 = ₹57,900 |
| **Rate type** | The unit of the rates below: % per year or % per month | The slab rates; the loan's rate box (always shown a year: 1.5% a month → 18) | % per year |
| **Calculate by** | How the time is counted: **MyBook** (every started month is a month, at least 1), **Exact days**, **Months (half / full)** | Auto interest on Part Payment, Release, Re-loan, Interest Calculator, reports, auction dues; the blue ⓘ line on New Loan | MyBook: 40 days = 2 months |
| **Slabs** (rate by age) | The rate up to 3 / 6 / 12 months and above. The first rate fills the loan's rate box | Loan rate on New Loan; the **rate table** on the bill (3 / 6 / 12 / above 12 months) | ≤3m 15% · ≤6m 18% · ≤12m 20% · >12 24% |
| **Slab mode** | **From loan date** - the slab the loan has reached is used for the whole period. **Stepped** - each period at its own rate | Auto interest of **Exact days / Months** schemes (MyBook uses the loan's one rate) | 7 months, from loan date = all 7 months at 20% |
| **Minimum days** | Interest is never for fewer days | **Exact days / Months** schemes and **Simple (by days)** loans. MyBook always charges at least 1 month | 7 → released after 2 days pays 7 days |
| **Tenure (months)** | Loan period | **Due date** (settle before) = loan date + tenure → overdue, reminders, penal interest, auction lists | 12 → due 27/11/2027 |
| **Grace days** | Days after the full months that are not charged | **Exact days / Months** schemes and **Simple (by days)** loans. MyBook uses only System Control → *Release: grace days* | 3 → 1 month 2 days = 1 month |
| **Penal % p.a. after due** | Extra yearly interest after the due date | *Penal (late) interest* at Release / Re-loan - **Exact days / Months** schemes and **Simple (by days)** loans (a Flat / Compound loan on a MyBook scheme has no penal) | 2% a year on ₹50,000 for 30 days = ₹82 |
| **Doc charge % / fixed ₹** | Document charges worked out from the loan | Only for entries made without the Doc. charges box (e.g. loan import). On New Loan / Re-loan the **Doc. charges** box is used (starts at 0) | 0.5% of ₹50,000 = ₹250 |
| **Advance interest (months)** | Months taken in advance when Advance interest is **Auto** (0 = 1 month) | New Loan / Re-loan *Advance interest* | 1 → ₹750 on ₹50,000 at 18% |
| **Min loan ₹ / Max loan ₹** | Smallest / biggest loan on this scheme (0 = no limit) | New Loan save is stopped outside the limits | Min 5,000 |
| **Only for branch** | Blank = all branches | The scheme is offered only in that branch | Kottar Branch |
| **Active** | Off = not offered for new loans | Loans already on it keep working | - |

## If you change a scheme - what changes?
| You change | Loans already given | New loans |
|---|---|---|
| **Slab rates / rate type** | **No change** - the rate is saved on each loan | Use the new rates |
| **LTV %** | No change (eligible amount saved on the loan) | New eligible amount |
| **Tenure** | No change (due date saved on the loan) | New due date |
| **Advance months, doc charges** | No change | New defaults |
| **Calculate by, slab mode, minimum days, grace days, penal %** | **Changes now** - every open loan on this scheme is worked out the new way from today | Same |
| **Name, metal, branch, min / max** | No change to the money | New loans follow it |
| **Rate table on the bill** | A **reprint** shows the table as it is now | Same |

> To change the rules for future loans only, make a **new scheme** (e.g. GL003) and switch the old one **off** - open loans stay as they are.

## Real-life example
The shop runs two gold schemes:

| | GL001 (75% LTV) | GL002 (80% LTV) |
|---|---|---|
| Up to 3 months | 15% | 18% |
| Up to 6 months | 18% | 20% |
| Up to 12 months | 20% | 22% |
| Above 12 months | 24% | 24% |
| Calculate by | Exact days | Exact days |
| Minimum days | 7 | 7 |

Customer's chain is worth ₹72,400.
- On **GL001** she can get up to ₹54,300 at 15% a year.
- On **GL002** she can get up to ₹57,900, but at 18% a year.

She takes ₹56,000, so the cashier picks **GL002** (₹56,000 is above GL001's ₹54,300). The bill prints both rows (75% and 80%) so she can see the difference.

# Items, Metals & Purity
- **Masters → Items** - jewel names, gold / silver, Tamil name.
- **Masters → Metal & Purity** - metals (Gold, Silver) and purities (Fine 100, Ornament 92 …).

# Company Information
**Masters → Company Information** - name, address, licence, phones, logo, bill heading (see *First-time setup*). The licence number and phones here are the **default**: when a branch has its own licence number and contact numbers (Settings → More → Branches), the branch's are shown and printed.

| Field | Where it appears |
|---|---|
| **Logo** | Top left of **every print** (bills, receipts, reports, notices, estimate, ID cards), sign-in page |
| **Company name** | Every print heading (red), browser tab, sign-in page, end of every SMS (`{company}`), WhatsApp messages |
| **Address lines** | Every print heading, notice letters ("From") |
| **Licence no / mobile** | Print heading when the branch has none of its own |

Example: change the logo once here → the next loan bill, receipt and Day Report all print the new logo.

# Employees, Attendance, Salary, Designations
- **Masters → Employees** - staff records: code, name, phone, address, designation, joining date, basic salary, photos; give a login (username / password) to an employee.
- **Masters → Attendance** - pick the date, mark each person P (present), A (absent), H (half day), L (leave), WO (week off), in / out time → Save.
- **Masters → Salary** - month, basic, allowances, deductions, advance recovery → net → pay by cash / bank (posted to the Salary account).
- **Masters → Designations** - Manager, Cashier, Appraiser …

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

---

# SMS and WhatsApp

## SMS - sent by the server, automatically
SMS is created on: **new loan**, **interest / part payment**, **release**, **due reminders** (from Auction List, or every day by the reminder job). Every 30 seconds the server sends the waiting messages through your SMS provider; a failed one is tried 3 times.

### Set up (once)
1. Take an Indian bulk-SMS provider with DLT registration: sender ID and approved templates.
2. Get the provider's send link, for example
   `https://api.provider.com/send?apikey=KEY&sender=ABCDEF&to={phone}&text={message}&peid=ENTITY_ID&templateid={template_id}`
   Keep `{phone}`, `{message}` and `{template_id}` - the app fills them for every SMS. `{template_id}` is the **DLT template id** typed on that message in the Templates tab (step 4). Your entity id (PE ID) and sender id never change, so type them straight into the link.
3. **Settings → SMS Settings → Auto SMS Rules**: *Enable SMS* on, paste *Provider URL*, switch on the events you want → **Save settings**.
   *Failure text in the provider answer* (optional) - many gateways answer "OK" (HTTP 200) even when they refuse a message and write the error in the reply. Type the words that mean *not sent*, comma between - e.g. `error, invalid, fail`. A reply with one of them is marked *FAILED* with the provider's words, and tried again up to 3 times.
4. **Templates** tab - every message the app sends is here (10): SMS *New loan, Interest / part payment, Loan closed, Due reminder / auction notice, Birthday wishes, Daily summary to owner* and WhatsApp *New loan, Loan released, Part payment, Interest received*. Make each SMS the same as the approved template and add the DLT template id. While editing, the hint under the text lists the `{words}` that message can use (e.g. `{name}` `{loan_no}` `{amount}` `{date}`). Switching a template **off** stops that message (WhatsApp then uses the built-in text).
5. Optional - **Daily due reminders**: send every day after (10:00), interest not paid for (3) months, remind loans past settle-before date, do not repeat within (15) days. *Send Reminders Now* sends at once; the table shows who will get one.

### Check
Give a test loan to your own mobile → **Queue & Log** tab:
- *SENT* - working.
- *SKIPPED - Provider URL not set* - do step 3.
- *FAILED - No DLT template id on the "…" template* - the link has `{template_id}` but that message has no DLT template id: type it in Templates, then **Retry failed**.
- *FAILED - Provider said: …* - the gateway refused it (wrong template id, text not matching the approved template, sender not approved). Fix it, **Retry failed**.

## BSNL DLT and BSNL Bulk SMS
Every business SMS in India must be registered on DLT, and the text the app sends must match the approved template word for word. The full step-by-step setup - what to click on the **BSNL DLT portal**, on **BSNL Bulk SMS (BRPS)** and in this app, with a complete worked example - is in the chapter **SMS setup with BSNL DLT and BSNL Bulk SMS - step by step**.

## Automations (each one is off until you switch it on)
**Auto SMS Rules → Automations**, then **Save**:
- **Daily summary to owner** - owner mobile(s) (comma between two), *Send the daily summary after* (e.g. 20:00). Once a day: loans, releases, interest, cash, open loans, overdue. The text is the *Daily summary to owner* template.
- **Birthday wishes** - *Send birthday wishes after* (e.g. 09:00) - to customers with an open loan whose date of birth is today (fill the date of birth in the customer form). Text: *Birthday wishes* template.
- **Remind when loans come close to their gold value** (gold-rate watch) - a reminder on the home screen / 🔔 when loan + interest reaches 85% or more of the gold value at today's rate.
- **Customer loan-status link** and *works for (days)* (default 30) - lets staff make a view-only link for a customer (chapter *Records → Customers*). Off = every link stops at once.

All of these need **Enable SMS** on (except the gold-rate watch and the customer link). Each is sent at most once a day. To test safely, leave *Provider URL* empty - the message appears in **Queue & Log** as *Skipped* and nothing is sent.

## WhatsApp - opened on your phone / computer
No setup. Install WhatsApp or sign in to WhatsApp Web on the counter computer.

**Open WhatsApp after saving** - Settings → System Control → Messages: *WhatsApp: new loan / release / part payment / interest*. After the save, WhatsApp opens on the customer's number with the message typed in - the shop name (Company Information) on the first line, amounts in whole rupees (Rs 68,000), and the period of an interest receipt (*for 15 days* or *for 2 month(s)*). The words come from the WhatsApp templates (Templates tab); `{period}` is the period. If the browser blocks the new tab, allow pop-ups for the app.
- **Customers → customer → WhatsApp** - opens the chat.
- **Customer Ledger → WhatsApp (Ctrl+W)** - chat with the loan details typed in.
- **Auction List → WhatsApp / SMS (Ctrl+W)** - SMS reminder for the ticked loans; with one loan ticked, WhatsApp opens with the due message.
You press *Send* in WhatsApp. These are not kept in the Queue & Log.

---

# SMS setup with BSNL DLT and BSNL Bulk SMS

This chapter is for the **owner**. Follow it once, from top to bottom, and the app will send SMS to customers by itself: when a loan is given, when interest is paid, when a loan is closed, and for due reminders.

Take your time. Each step says **which website**, **which menu to click**, **what to type** and **what you should see**. A full worked example is at the end.

## First, understand the three places

| Place | Think of it as | What you do there |
|---|---|---|
| **BSNL DLT portal** - `ucc-bsnl.co.in` | The **permission office** | Register your sender name and the exact words of every SMS. Nothing is sent from here. |
| **BSNL Bulk SMS (BRPS)** - `bulksms.bsnl.in` | The **post office** | Holds your SMS balance and actually sends the SMS. Gives the app its sending link. |
| **This app** - Settings → SMS Settings | The **clerk who writes the letters** | Fills in the customer's name, loan no, amount and date, and hands the SMS to the post office. |

The post office sends an SMS only if the permission office has approved **the same words**, from **the same sender name**, with **the same template ID**. That is the whole secret. Almost every SMS problem is one word that does not match.

## What you need before you start

- ☐ The **DLT login** (ucc-bsnl.co.in) - username and password.
- ☐ The **Bulk SMS login** (bulksms.bsnl.in) - username and password.
- ☐ Some **SMS balance** on the Bulk SMS account (shown as *TOTAL BALANCE* on its Dashboard).
- ☐ Your own mobile number, for testing.
- ☐ A notebook (or a text file) to write down IDs. You will copy long numbers - copy them, do not type them by hand.

Words you will meet:

| Word | Means | Example |
|---|---|---|
| **Entity ID (PE ID)** | Your business's number on DLT | 1401xxxxxxxxxxxxxxx (19 digits) |
| **Header (Sender ID)** | The 6-letter name customers see as the sender | MCRFIN → the phone shows *VM-MCRFIN* |
| **Content template** | The exact words of one SMS, with blanks | Dear {#var#}, received Rs.{#var#} … |
| **{#var#}** | A blank the app fills in (name, amount, date …). One blank holds up to 30 letters | {#var#} → *Ravi Kumar* |
| **Template ID** | The number DLT gives an approved template | 1207xxxxxxxxxxxxxxx (19 digits) |
| **TM ID** | The number of the company that sends your SMS (here BSNL itself) | 1402537140000015510 (BSNL KERALA) |
| **PE-TM chain** | The link that says "this TM may send my SMS" | Entity → BSNL KERALA |

---

# Part A - BSNL DLT portal (ucc-bsnl.co.in)

Sign in. The **DASHBOARD** shows your *EntityID*, *EntityName* and how many headers and templates are approved. The menu at the top has: **DASHBOARD · HEADERS · TEMPLATES · TELEMARKETERS · PE-TM CHAINS · CTA WHITELISTING**.

### Step A1 - Write down your Entity ID and Entity Name
1. Stay on **DASHBOARD**.
2. Copy the number after **EntityID-** and the name after **EntityName-** into your notebook.
3. **The Entity Name matters:** the SMS should end with this name (or the brand name your approved templates already use). Example: if the Entity Name is *MICRO FINANCE*, end every SMS with *- MICRO FINANCE*.

### Step A2 - Choose the sender name (HEADERS)
1. Click **HEADERS**.
2. You see a list with a status for each: *Approved*, *Pending* or *Rejected*.
3. Pick one **Approved** header of type *Transactional / Service* (*Service Implicit* also works). Write it down, e.g. **MCRFIN**.
4. No approved header? Click **Add / Register Header**, type 6 capital letters that look like your business name (e.g. *RJMGLD*), choose *Transactional* / *Service*, and submit. Wait for approval (usually 1-2 working days).

### Step A3 - Get the SMS words approved (TEMPLATES)
The app sends four kinds of SMS. Each one needs **one approved content template**.

1. Click **TEMPLATES** → open the list of **Content Templates** (not *Consent* templates).
2. **First look at what is already approved.** If an approved template already says the same thing (e.g. *"Dear {#var#}, received Rs.{#var#} towards loan {#var#} …"*), you can use it - write down its **Template ID** and copy its **exact text**.
3. For each of the four that is missing, click **Add / Create Content Template** and fill in:

| Field on DLT | What to choose / type |
|---|---|
| Template type | **Service Implicit** |
| Header | The header from Step A2 (e.g. MCRFIN) |
| Category | Banking / Insurance / Financial products (or the nearest one) |
| Template name | Any name you will recognise, e.g. *Loan interest received* |
| Template content | The text from the table below - **copy it, then change only the name at the end** to your Entity Name |

| App message | Text to register on DLT (change *MICRO FINANCE* to your Entity Name) |
|---|---|
| **New loan** | `Dear {#var#}, your gold loan {#var#} of Rs.{#var#} dated {#var#} is sanctioned. Net wt {#var#} g. Thank you. - MICRO FINANCE` |
| **Interest received** | `Dear {#var#}, received Rs.{#var#} towards loan {#var#} on {#var#}. Thank you. - MICRO FINANCE` |
| **Loan closed** | `Dear {#var#}, your loan {#var#} is closed on {#var#}. Amount received Rs.{#var#}. Thank you. - MICRO FINANCE` |
| **Due reminder** | `Dear {#var#}, your loan {#var#} is overdue. Please pay the interest / renew at the earliest to avoid auction. - MICRO FINANCE` |

4. Submit each one. After approval (usually 1-2 working days) each gets a **Template ID**. Write it down **next to its message name**:

| App message | Template ID (write yours here) |
|---|---|
| New loan | 1207……………… |
| Interest received | 1207……………… |
| Loan closed | 1207……………… |
| Due reminder | 1207……………… |

> Do not add a phone number or a website link in the text. If you ever do, it must first be approved in **CTA WHITELISTING**.

### Step A4 - Link BSNL as your sender (PE-TM CHAINS) - do not skip
1. Click **PE-TM CHAINS**.
2. Look for a chain that has **BSNL KERALA** with TM ID **1402537140000015510** (the ID BSNL Bulk SMS asks for on its Dashboard notice).
3. If it is there and active - done.
4. If not, click **Add / Create Chain**, enter TM ID **1402537140000015510** (choose BSNL KERALA when it shows), and save / submit.
5. Without this chain **every SMS is blocked**, even with approved templates.

You can ignore **TELEMARKETERS** (only a list) and **CTA WHITELISTING** (only for links / phone numbers inside an SMS).

---

# Part B - BSNL Bulk SMS (bulksms.bsnl.in)

Sign in. The **Dashboard** shows your business name, address and **TOTAL BALANCE**, and a notice about the PE-TM chain. The left menu has: **Dashboard · Plans & Recharge · Template Details · Instant SMS · Common SMS · Individual SMS · View Campaigns · API Details · Help**.

### Step B1 - Check the balance (Dashboard / Plans & Recharge)
- **TOTAL BALANCE** is how many SMS you can still send. One SMS of up to 160 letters uses about one credit; a longer one uses two.
- To add more, use **Plans & Recharge**.

### Step B2 - Check the templates came across (Template Details)
1. Click **Template Details**.
2. The templates approved in Step A3 should be listed with the same **Template ID** and header.
3. If one is missing, use the add / sync option on this screen (or wait - new approvals can take a few hours to appear).

### Step B3 - Send one test SMS by hand (Instant SMS)
This proves Part A is right **before** the app is involved.
1. Click **Instant SMS**.
2. Choose the **header** (e.g. MCRFIN) and the **Interest received** template.
3. Fill the blanks with test words, e.g. *Test*, *100*, *K1*, *16/11/2026*.
4. Mobile number: **your own**. Press **Send**.
5. The SMS arrives on your phone → Part A is correct. Go on.
   It does not arrive → **View Campaigns** shows the status and reason. The usual reasons: chain missing (A4), template text changed, wrong header.

### Step B4 - Get the sending link for the app (API Details)
1. Click **API Details**.
2. You see an **API URL / link** and an **API key** (a secret, like a password). Keep the key private.
3. The app needs a link it can open for every SMS, with these parts in it:

| Part of the link | What it is | You put in the app |
|---|---|---|
| Key / username / password | Your account | Type your real key here |
| Sender / header | The header from A2 | Type it, e.g. `MCRFIN` |
| Entity ID / PE ID | From A1 | Type it |
| Mobile number | Changes every SMS | Type **{phone}** |
| Message text | Changes every SMS | Type **{message}** |
| Template ID | Changes every SMS | Type **{template_id}** |

4. Copy the example link shown on API Details into your notebook. In Part C you will replace the mobile number, the message and the template ID in it with `{phone}`, `{message}` and `{template_id}`.

> If **API Details** shows only a "POST / JSON" method and no link that can be opened in a browser, stop here and contact your software support with a screenshot of API Details (key covered). The app sends SMS by opening a link.

---

# Part C - inside this app (Settings → SMS Settings)

Sign in as the owner. Open **Settings → SMS Settings**. It has three tabs: **Queue & Log**, **Templates**, **Auto SMS Rules**.

### Step C1 - Put the approved words and IDs in the app (Templates tab)
1. Click **Templates**. Each row has a coloured tag: **SMS** (blue) or **WhatsApp** (green). Work only on the **SMS** ones.
2. Click the **New loan (SMS)** row to open it.
3. **Message** - make it **exactly** the DLT text, with the app's words in place of each `{#var#}`, in the same order:

| Message | Type this in the app (with your Entity Name at the end) |
|---|---|
| New loan | `Dear {name}, your gold loan {loan_no} of Rs.{amount} dated {date} is sanctioned. Net wt {weight} g. Thank you. - MICRO FINANCE` |
| Interest received | `Dear {name}, received Rs.{amount} towards loan {loan_no} on {date}. Thank you. - MICRO FINANCE` |
| Loan closed | `Dear {name}, your loan {loan_no} is closed on {date}. Amount received Rs.{amount}. Thank you. - MICRO FINANCE` |
| Due reminder | `Dear {name}, your loan {loan_no} is overdue. Please pay the interest / renew at the earliest to avoid auction. - MICRO FINANCE` |

   The app's own text ends with `- {company}` (it fills in the name from Company Information). If your DLT templates end with a **different** name (e.g. the Entity Name *MICRO FINANCE* while the company is *RJM Gold Finance*), **type the DLT name itself** instead of `{company}`, as in the table.
4. **DLT template id** - paste the Template ID of that message (from A3).
5. **Active** - on. **Save (F2)**.
6. Do the same for **Interest received**, **Loan closed** and **Due reminder**.
7. Switch **off** (Active off) every SMS template you did **not** register: *Birthday wishes* and *Daily summary to owner*, unless you registered them too.

### Step C2 - Connect the app to the post office (Auto SMS Rules tab)
1. Click **Auto SMS Rules**.
2. **Enable SMS** - on.
3. **Provider URL** - paste the link from B4, with `{phone}`, `{message}` and `{template_id}` in their places.
4. **Failure text in the provider answer** - type the words BSNL uses when it refuses, e.g. `error, invalid, fail` (comma between). Then a refused SMS shows as *FAILED* in the app instead of *SENT*.
5. Switch on the events you want: **On new loan**, **On interest / part payment**, **On release**, **Due reminders**.
6. Optional - **Daily due reminders**: send after *10:00*, interest not paid for *3* months, also loans past the settle date, not again within *15* days.
7. **Save**.

### Step C3 - Test from the app (Queue & Log tab)
1. Take a small test entry for a customer whose mobile is **your own** - e.g. an interest receipt of Rs 100 on a test loan.
2. Within a minute open **Queue & Log**:

| You see | Means | Do |
|---|---|---|
| **SENT** and the SMS arrives | Everything works | Done |
| **SENT** but no SMS | BSNL accepted it, the operator dropped it | Bulk SMS → **View Campaigns** for the reason; usually the text does not match DLT word for word, or the chain (A4) is missing |
| **FAILED - No DLT template id on the "…" template** | C1 step 4 missed | Paste the Template ID, then **Retry failed** |
| **FAILED - Provider said: …** | BSNL refused it | Read the words; wrong key / header / template ID. Fix, then **Retry failed** |
| **FAILED - HTTP 401 / 404** | Wrong link or key | Check the Provider URL (B4) |
| **SKIPPED - Provider URL not set** | C2 not saved | Paste the link, Save |

3. Cancel the test entry if it was only a test (Loan Details → History → undo).

---

# A complete worked example (one message, start to finish)

Shop: entity **MICRO FINANCE**, header **MCRFIN**. Message: **Interest received**. (The IDs below are examples - use your own.)

**1. On DLT (A3)** - register:
`Dear {#var#}, received Rs.{#var#} towards loan {#var#} on {#var#}. Thank you. - MICRO FINANCE`
→ approved, Template ID **1207171234567890123**.

**2. On DLT (A4)** - chain with BSNL KERALA **1402537140000015510** is active.

**3. On Bulk SMS (B3)** - Instant SMS with *Test / 100 / K1 / 16/11/2026* to your own mobile → it arrives.

**4. On Bulk SMS (B4)** - API Details shows a link like:
`https://bulksms.bsnl.in/…/send?key=AB12CD34&sender=MCRFIN&mobile=9876543210&message=Hello&peid=1401…&templateid=1207…`

**5. In the app (C2)** - Provider URL becomes:
`https://bulksms.bsnl.in/…/send?key=AB12CD34&sender=MCRFIN&mobile={phone}&message={message}&peid=1401…&templateid={template_id}`

**6. In the app (C1)** - *Interest received (SMS)*:
- Message: `Dear {name}, received Rs.{amount} towards loan {loan_no} on {date}. Thank you. - MICRO FINANCE`
- DLT template id: `1207171234567890123`

**7. At the counter** - Ravi Kumar (mobile 9876543210) pays Rs 1,500 interest on loan K12 on 16/11/2026. The app opens the link with:
- `{phone}` = 9876543210
- `{message}` = Dear Ravi Kumar, received Rs.1500 towards loan K12 on 16/11/2026. Thank you. - MICRO FINANCE
- `{template_id}` = 1207171234567890123

**8. Ravi's phone shows**, from *VM-MCRFIN*:
> Dear Ravi Kumar, received Rs.1500 towards loan K12 on 16/11/2026. Thank you. - MICRO FINANCE

**9. Queue & Log** shows the row as **SENT**, and the Bulk SMS balance goes down by one.

---

## Quick checklist

- ☐ A1 Entity ID and Entity Name written down
- ☐ A2 One approved header (e.g. MCRFIN)
- ☐ A3 Four approved content templates, Template IDs written down
- ☐ A4 PE-TM chain with BSNL KERALA 1402537140000015510
- ☐ B1 Balance available
- ☐ B2 Templates visible in Template Details
- ☐ B3 Instant SMS test reached your phone
- ☐ B4 API link copied
- ☐ C1 Four SMS templates in the app: same words, Template IDs, others switched off
- ☐ C2 Enable SMS, Provider URL with {phone} {message} {template_id}, events on, Saved
- ☐ C3 Test entry → SENT and SMS received

## If something goes wrong

| Problem | Most likely cause |
|---|---|
| No SMS at all, even from Instant SMS | PE-TM chain missing (A4), or balance is 0 |
| Instant SMS works, app SMS does not arrive | App text differs from DLT text (C1) - compare letter by letter, including spaces, commas and the name at the end |
| "Template not found" / "invalid template" | Wrong Template ID in the app, or the template belongs to another header |
| Some SMS arrive, some do not | One template is not approved or has a different text |
| Long names cut or rejected | A value longer than 30 letters in one `{#var#}` |

> WhatsApp messages from the app need none of this - they open WhatsApp on the counter computer.
> Changing the shop name later? Change the DLT templates first, wait for approval, then change the app.

---

# Backup Database

**Settings → Backup Database**
- **Backup tab** - **Take Full Backup Now (F2)** downloads a `.json.gz` of everything (all branches, users, settings). Keep it on a pen drive / Google Drive. *Export Branch Data* is a readable copy for checking, not for restore.
- **Auto Backup tab** - every day after the set time (21:00) the server saves a full backup in its *backups* folder and keeps the newest 30. If the computer was off, it runs when the server starts that day. *Back Up to Server Now* makes one at once.
- **History** - every backup with rows, size, type, who.

# Restore (owner only)
**Backup Database → Restore**
1. Choose a **server backup file** or **Upload a file** (a full backup).
2. Type **RESTORE** and your password → **Restore Backup**.
3. A safety backup of the current data is saved first. Everything after that backup is replaced. The Audit Trail is kept.

# Start Fresh (owner only)
**Settings → Start Fresh** - once, before real work, to remove practice entries.
- *Will be removed*: loans, releases, interest, bank, vouchers, day end, auction, salary, SMS logs, customers who had practice loans (counts shown).
- *Will be kept*: company, branches, users, items, rates, schemes, settings, bank accounts, employees, customers without loans.
- Next loan no. and start (billing) date → type **START FRESH** + password → **Remove practice entries**. A full backup is saved first.

# Year End Process (owner only)
**Settings → Year End Process** - after 31 March.
1. Checks: billing date is in the new year, Day End done, backup folder ready. Tiles: loans given, released, net profit, pending loans, carried forward; chart given vs released.
2. Tabs: Checks, Accounts, Pending Loans, Log.
3. **Start Year End (Admin)** - the year is closed, the new year starts; open loans continue in the new year. Print pending loans / year end (F9).

# Database Migration (Import)
**Settings → Database Migration** - bring customers and loans from another software using an Excel / CSV file (one row per customer / loan). Loans come in as old (opening) loans. Download the sample file, fill it, import, read the result (imported / skipped with reasons).

---

# Problems and questions

| You see | Do this |
|---|---|
| "New loan blocked - enter today's rate" / gold rate red | Masters → Gold / Silver Rate → Save today's rate |
| Billing date is behind today | Settings → Day End - close the old day(s) one by one |
| "Day is closed up to dd-mm-yyyy. Entries are locked." | The day is closed. A Super Admin can reopen it in Settings → Day Close |
| "You are not allowed to make back-dated entries" | Your role has no back-date permission - ask the manager |
| "Loan amount is above the eligible amount" | Lower the amount, or the scheme LTV is small (MyBook scheme only warns above 85%) |
| "Top-up is allowed only within 3 days" | Use Re-loan |
| "This is an Old Loan Entry - Top-up is not allowed" | Use Re-loan |
| "Loan is pledged in bank" | Bank → Release from Bank first |
| Discount asks for a password | Discount above the System Control limit - a manager types their username and password |
| Menu / screen missing | Your role does not have it - Settings → Users & Roles → Roles & Permissions |
| Printer does not print | Check the printer in Windows, Settings → Printer Setup → test print; the browser print box must have the right printer |
| SMS not going | SMS chapter → Queue & Log - read the status / error |
| Wrong entry saved | Loan Details → History → cancel the last entry (manager), or Loan → Edit Loan Record |
| Lost data / computer changed | Settings → Backup Database → Restore (owner) |
| "Sent for manager approval - request #12" | Not saved yet. Wait for the manager, then **Approvals → Approved - to complete → Complete** |
| My request is in *History* as **Rejected** | Read the manager's note, enter it again correctly |
| "The last try to complete failed: …" on a request | Something changed meanwhile (loan released, payment lines do not add up …). The manager corrects it (*Open in screen*), then Complete again |
| "This would make a different entry than request #…" | While correcting a request you changed its kind (e.g. added a part amount to an interest receipt). Reject it and ask the counter to enter it again |
| Approvals button / 🛡 shows a number | Manager: entries waiting for you. Counter: entries approved and ready to **Complete** |
| "You cannot approve your own request" | Another manager (or the owner) must approve it |
| "The database needs an update - run npm run db:migrate" | The program was updated but the database was not - the person who installs the app runs the update once |
| A blank screen after an update | Close the browser tab and open the app again; if it stays blank, the person who runs the app restarts it |

## Interest - how it is worked out
- **Every started month is one month** (grace days 0). 7 days = 1 month, 1 month 1 day = 2 months. Minimum 1 month.
- **Flat**: interest per month (rounded to the rupee) × months.
- **Compound**: each full 12 months, that year's interest is added to the amount. Rounded at the end.
- **Due = total interest − advance interest − interest already paid.** Part payments do not lower the interest (it stays on the loan amount).

Example ₹12,345 at 1.5% p.m.: per month ₹185. 22 months flat = 22 × 185 − 185 advance = **₹3,885**. Compound = 2,222 (year 1) + 14,567 × 1.5% × 10 = 2,185 → 4,407 − 185 = **₹4,222**.

## Item value
Fine weight (net × purity ÷ 100, 3 decimals) × fine (100%) rate, rounded to the nearest ₹100.

**New Loan has "Loan Int. % P.A." and another rate inside Advance interest - which one counts?**
Both, for different things. *Loan Int. % P.A.* is the loan's rate a year (18 = 1.5% a month), used every month until release. The rate inside *Advance interest* is only for the advance taken today; it copies the loan rate until you type a different one. See *Interest - Auto or Manual*.

**Why does the box say 18 when we lend at 1.5%?**
The loan's rate is typed **a year**: 1.5% a month × 12 = 18% a year. The line under the box shows *= 1.5% a month*, and the interest is the same.

**Do I have to pick a scheme?**
No. *No scheme* uses the shop's default scheme (GL000) - its LTV, due date and counting. Pick a scheme only when the customer agreed to a different product (e.g. 80% LTV at a higher rate). See *Masters → Loan Schemes*.

**Flat, Compound or Simple - which one?**
*Flat* / *Compound* - interest on the loan amount by the scheme's months; part payments do not lower it. *Simple (by days)* - interest on the balance by exact days; a part payment lowers it at once. Example ₹1,00,000 at 18%, ₹50,000 paid on day 30, closed day 45: Flat ₹3,000, Simple ₹1,849.

**If I change a scheme, do old loans change?**
Their rate, due date and eligible amount do not. How the interest is **counted** (MyBook / days / months, minimum and grace days, penal %) changes for every open loan on that scheme. See *What changes what*.

**Is a loan's interest only by months, or also by days?**
It depends on the scheme. *MyBook* schemes count every started month; *Exact days* schemes (e.g. GL001 / GL002) count the actual days; *Months (half / full)* count half months. The blue ⓘ line on New Loan / Re-loan tells you. Any single receipt can still be taken by days with Manual → Days.

**Is interest charged on the advance interest?**
No. The advance is interest paid early - it is deducted from the amount paid out and counted as interest already paid. Interest is always on the loan amount.
