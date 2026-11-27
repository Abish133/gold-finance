---
title: Welcome - how this app works
group: Start here
screens: *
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
