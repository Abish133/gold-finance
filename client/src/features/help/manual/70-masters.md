---
title: Masters
group: Masters
screens: m_rates, m_schemes, m_items, m_metals, s_company, employees, attendance, salary, m_designations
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

**No scheme** on a loan = the **default scheme**: **GL000**, else the first *RJM Gold* scheme, else the first active scheme. Its code prints on the bill and shows in reports.

## Every field explained
| Field | What it does | Where it is used | Example |
|---|---|---|---|
| **Scheme code / name** | How the scheme is called | Scheme box on New Loan / Re-loan, *கடன் திட்டம்* on the bill, scheme-wise reports, Interest Calculator | GL002 · Gold Loan 80% |
| **Metal** | Which loans may use it (blank = any) | New Loan offers it only for that metal; the bill's rate table uses the schemes of the loan's metal | Gold |
| **LTV % of rate** | Most that can be lent = item value × LTV % | **Eligible amount** and **Max** on New Loan / Re-loan, LTV bar, the **75% / 80% rows** of the bill's rate table | 80% of ₹72,400 = ₹57,900 |
| **Rate type** | The unit of the rates below: % per year or % per month | The slab rates; the loan's rate box (always shown a year: 1.5% a month → 18) | % per year |
| **Calculate by** | How the time is counted: **RJM Gold** (every started month is a month, at least 1), **Exact days**, **Months (half / full)** | Auto interest on Part Payment, Release, Re-loan, Interest Calculator, reports, auction dues; the blue ⓘ line on New Loan | RJM Gold: 40 days = 2 months |
| **Slabs** (rate by age) | The rate up to 3 / 6 / 12 months and above. The first rate fills the loan's rate box | Loan rate on New Loan; the **rate table** on the bill (3 / 6 / 12 / above 12 months) | ≤3m 15% · ≤6m 18% · ≤12m 20% · >12 24% |
| **Slab mode** | **From loan date** - the slab the loan has reached is used for the whole period. **Stepped** - each period at its own rate | Auto interest of **Exact days / Months** schemes (RJM Gold uses the loan's one rate) | 7 months, from loan date = all 7 months at 20% |
| **Minimum days** | Interest is never for fewer days | **Exact days / Months** schemes and **Simple (by days)** loans. RJM Gold always charges at least 1 month | 7 → released after 2 days pays 7 days |
| **Tenure (months)** | Loan period | **Due date** (settle before) = loan date + tenure → overdue, reminders, penal interest, auction lists | 12 → due 27/11/2027 |
| **Grace days** | Days after the full months that are not charged | **Exact days / Months** schemes and **Simple (by days)** loans. RJM Gold uses only System Control → *Release: grace days* | 3 → 1 month 2 days = 1 month |
| **Penal % p.a. after due** | Extra yearly interest after the due date | *Penal (late) interest* at Release / Re-loan - **Exact days / Months** schemes and **Simple (by days)** loans (a Flat / Compound loan on an RJM Gold scheme has no penal) | 2% a year on ₹50,000 for 30 days = ₹82 |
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
