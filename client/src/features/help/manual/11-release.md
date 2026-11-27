---
title: Release Loan
group: Loan
screens: loan_release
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
