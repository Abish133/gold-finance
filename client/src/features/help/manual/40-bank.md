---
title: Bank (Potali)
group: Bank
screens: bank_pledge, bank_accounts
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
