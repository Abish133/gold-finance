---
title: Top-up Loan and Re-loan
group: Loan
screens: loan_topup, loan_renewal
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
| **Top-up amount** | Added to the loan: *New loan total*. Interest from now is on the new total. Must stay within the eligible amount (unless an RJM Gold scheme / allowed in System Control) | ₹1,000 → total ₹51,000 |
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
