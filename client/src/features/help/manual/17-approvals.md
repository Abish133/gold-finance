---
title: Manager approval (Approvals)
group: Loan
screens: approvals, loan_new, loan_old, loan_release, loan_interest, loan_part_payment, loan_topup, loan_renewal, loan_edit, bank_pledge, bank_accounts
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
