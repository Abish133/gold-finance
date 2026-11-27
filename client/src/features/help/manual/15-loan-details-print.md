---
title: Loan Details, Stickers, Duplicate Bill
group: Loan
screens: loan_list, loan_print, loan_sticker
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
