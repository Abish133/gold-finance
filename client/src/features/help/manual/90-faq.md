---
title: Problems and questions
group: Help
screens: *
---
# Problems and questions

| You see | Do this |
|---|---|
| "New loan blocked - enter today's rate" / gold rate red | Masters → Gold / Silver Rate → Save today's rate |
| Billing date is behind today | Settings → Day End - close the old day(s) one by one |
| "Day is closed up to dd-mm-yyyy. Entries are locked." | The day is closed. A Super Admin can reopen it in Settings → Day Close |
| "You are not allowed to make back-dated entries" | Your role has no back-date permission - ask the manager |
| "Loan amount is above the eligible amount" | Lower the amount, or the scheme LTV is small (RJM Gold scheme only warns above 85%) |
| "Top-up is allowed only within 3 days" | Use Re-loan |
| "This is an Old Loan Entry - Top-up is not allowed" | Use Re-loan |
| "Loan is pledged in bank" | Bank → Release from Bank first |
| Discount asks for a password | Discount above the System Control limit - a manager types their username and password |
| Menu / screen missing | Your role does not have it - Settings → Users & Roles → Roles & Permissions |
| Printer does not print | Check the printer in Windows, Settings → Printer Setup → test print; the browser print box must have the right printer |
| SMS not going | SMS chapter → Queue & Log - read the status / error |
| Wrong entry saved | Loan Details → History → cancel the last entry (manager), or Loan → Edit Loan Record |
| Lost data / computer changed | Settings → Backup Database → Restore (owner) |
| "Sent for manager approval - request #12" | Not saved yet. Wait for the manager, then **Approvals → Approved - to complete → Complete** |
| My request is in *History* as **Rejected** | Read the manager's note, enter it again correctly |
| "The last try to complete failed: …" on a request | Something changed meanwhile (loan released, payment lines do not add up …). The manager corrects it (*Open in screen*), then Complete again |
| "This would make a different entry than request #…" | While correcting a request you changed its kind (e.g. added a part amount to an interest receipt). Reject it and ask the counter to enter it again |
| Approvals button / 🛡 shows a number | Manager: entries waiting for you. Counter: entries approved and ready to **Complete** |
| "You cannot approve your own request" | Another manager (or the owner) must approve it |
| "The database needs an update - run npm run db:migrate" | The program was updated but the database was not - the person who installs the app runs the update once |
| A blank screen after an update | Close the browser tab and open the app again; if it stays blank, the person who runs the app restarts it |

## Interest - how it is worked out
- **Every started month is one month** (grace days 0). 7 days = 1 month, 1 month 1 day = 2 months. Minimum 1 month.
- **Flat**: interest per month (rounded to the rupee) × months.
- **Compound**: each full 12 months, that year's interest is added to the amount. Rounded at the end.
- **Due = total interest − advance interest − interest already paid.** Part payments do not lower the interest (it stays on the loan amount).

Example ₹12,345 at 1.5% p.m.: per month ₹185. 22 months flat = 22 × 185 − 185 advance = **₹3,885**. Compound = 2,222 (year 1) + 14,567 × 1.5% × 10 = 2,185 → 4,407 − 185 = **₹4,222**.

## Item value
Fine weight (net × purity ÷ 100, 3 decimals) × fine (100%) rate, rounded to the nearest ₹100.

**New Loan has "Loan Int. % P.A." and another rate inside Advance interest - which one counts?**
Both, for different things. *Loan Int. % P.A.* is the loan's rate a year (18 = 1.5% a month), used every month until release. The rate inside *Advance interest* is only for the advance taken today; it copies the loan rate until you type a different one. See *Interest - Auto or Manual*.

**Why does the box say 18 when we lend at 1.5%?**
The loan's rate is typed **a year**: 1.5% a month × 12 = 18% a year. The line under the box shows *= 1.5% a month*, and the interest is the same.

**Do I have to pick a scheme?**
No. *No scheme* uses the shop's default scheme (GL000) - its LTV, due date and counting. Pick a scheme only when the customer agreed to a different product (e.g. 80% LTV at a higher rate). See *Masters → Loan Schemes*.

**Flat, Compound or Simple - which one?**
*Flat* / *Compound* - interest on the loan amount by the scheme's months; part payments do not lower it. *Simple (by days)* - interest on the balance by exact days; a part payment lowers it at once. Example ₹1,00,000 at 18%, ₹50,000 paid on day 30, closed day 45: Flat ₹3,000, Simple ₹1,849.

**If I change a scheme, do old loans change?**
Their rate, due date and eligible amount do not. How the interest is **counted** (RJM Gold / days / months, minimum and grace days, penal %) changes for every open loan on that scheme. See *What changes what*.

**Is a loan's interest only by months, or also by days?**
It depends on the scheme. *RJM Gold* schemes count every started month; *Exact days* schemes (e.g. GL001 / GL002) count the actual days; *Months (half / full)* count half months. The blue ⓘ line on New Loan / Re-loan tells you. Any single receipt can still be taken by days with Manual → Days.

**Is interest charged on the advance interest?**
No. The advance is interest paid early - it is deducted from the amount paid out and counted as interest already paid. Interest is always on the loan amount.
