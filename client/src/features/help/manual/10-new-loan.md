---
title: New Loan
group: Loan
screens: loan_new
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
| **Loan amount (₹)** | The money given | The loan's principal: interest is worked on it; LTV = amount ÷ value. Above the eligible amount it is stopped (unless allowed in System Control or an RJM Gold scheme) | 50,000 |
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
