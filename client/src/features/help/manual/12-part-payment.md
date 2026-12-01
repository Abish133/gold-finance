---
title: Part Payment & Interest
group: Loan
screens: loan_part_payment, loan_interest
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
- **Flat / Compound** (RJM Gold) - interest stays on the **original** loan amount; the part amount is taken off what is owed at release.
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
