---
title: Interest Calculator, Old Loan Entry, Edit Loan
group: Loan
screens: interest_calculator, loan_old, loan_edit, loan_interest, loan_release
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
