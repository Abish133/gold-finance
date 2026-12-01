---
title: What changes what - quick reference
group: Start here
screens: *
---
# What changes what

Before you change a master or a setting, look here: **what it changes**, and whether it changes **only new entries** or **loans already given** too. Each line has an example.

## Rates and masters
| If you change … | It changes | Loans already given? | Example |
|---|---|---|---|
| **Today's gold / silver rate** (Masters → Gold / Silver Rate) | Item value, eligible amount, LTV on New Loan / Re-loan / Top-up; *value today* on Release, Stock Analysis, Bank pledge market value, Advisory *worth less than loan* | Their saved loan, value and eligible amount do **not** change; *value today* screens use the new rate | Gold 7,900 → 8,100: a 10 g 91.6% chain is worth ₹74,200 instead of ₹72,400 |
| **Scheme - rates, LTV, tenure, advance months** | New loans on that scheme | **No** - saved on each loan | GL002 LTV 80 → 85: new loans can get more; old loans keep their eligible amount |
| **Scheme - Calculate by, slab mode, minimum / grace days, penal %** | Auto interest | **Yes** - every open loan on the scheme from today | Minimum days 7 → 15: a loan released after 3 days now pays 15 days |
| **Scheme - Active off** | Not offered for new loans | No - they keep working | Retire GL001 → open GL001 loans run to release |
| **Company Information** (logo, name, address) | Every print heading, SMS / WhatsApp name, sign-in page | Reprints show the new heading | New logo → next Day Report prints it |
| **Branch** (licence no, contact numbers) | That branch's bills, receipts, notices, reports, header | Reprints show the new numbers | New mobile → acknowledge card *தொடர்புக்கு* line changes |
| **Items** (Masters → Items) | Names offered on New Loan | No - each loan keeps the name typed | Rename "Chain" to "Gold Chain" → old bills still say Chain |

## On a loan
| If you change … (Edit Loan Record) | It changes | Example |
|---|---|---|
| **Loan amount / rate** (only before any receipt) | Interest from the loan date, the loan's accounts | ₹50,000 → ₹45,000: interest ₹750 → ₹675 a month |
| **Interest type** | How the whole loan's interest is worked out | Flat → Simple: a part payment now lowers the interest |
| **Due date** | Overdue, penal interest, auction lists | 27/11/2027 → 27/05/2027: overdue six months earlier |
| **Items / weights** | Value, eligible amount, stock weight, bill | Less weight 0.250 → 0.500: net 9.750 g |
| **Customer** | Who the loan belongs to: ledger, SMS, bill | Moved to the husband's account |

## System Control (Settings → System Control)
| If you change … | It changes | Example |
|---|---|---|
| **Default interest type** | The interest type a new loan starts with | Simple (by days) → every new loan starts as Simple |
| **Advance interest** on / off | Whether new loans start with advance interest on Auto | Off → customer gets the full ₹50,000 |
| **LTV safe / warning %** | LTV bar colours; the *Continue?* question | Warning 85 → 80: an 82% loan asks before saving |
| **Allow loan above eligible amount** | Whether a loan may go above value × LTV | On → a ₹56,000 loan on ₹54,300 eligible is allowed |
| **Round eligible amount down to** | Eligible / Max | 1,000 → ₹54,350 shows as ₹54,000 |
| **Release: discount without admin** | When a manager must approve a discount / interest reduction | 500 → 1,000: a ₹700 reduction no longer asks |
| **Release: grace days** | Days not charged after full months - **all open loans** | 3 → released after 2 months 2 days pays 2 months |
| **Interest by days: minimum days** | Fewest days by Days | 7 → nobody can charge 5 days |
| **Top-up allowed within (days)** | Whether a top-up is allowed | 3 → 0: top-up any time |
| **Block new loan without today's rate** | Whether New Loan waits for the rate | Off → loans with yesterday's rate allowed |
| **Print / Messages / Home page** groups | What prints after saving, WhatsApp after saving, which home buttons / tiles show | *Print after release* off → print later from Duplicate Bill |

## People and permissions (Settings → Users & Roles)
| If you change … | It changes | Example |
|---|---|---|
| A screen ticked / not ticked for a role | Whether the role sees the menu and can save there | Untick *Release* for Viewer |
| **Needs approval** chip | Whether the role's entries on that screen wait for a manager | Cashier New Loan → *Needs approval*: every new loan goes to Approvals |
| **Approve requests** | Who may approve | Give it to the Accountant for bank entries |
| **Dashboard figures** | Whether the home page shows the shop's totals to that role | Off for Cashier |
| **Branch access** of a user | Which branches the user can open | Priya: Colachel only |

## Print settings (Settings → Print settings)
| If you change … | It changes | Example |
|---|---|---|
| **Receipt notes** | Lines under the rate table on the loan bill and acknowledge card | *குறைந்தபட்சம் 7 நாள் வட்டி பொருந்தும்.* |
| **Terms & conditions** | Page 2 of the loan bill | Add clause 21 |
| **Acknowledge card footer** | Working hours / holidays on page 3 | *ஞாயிறு விடுமுறை* |
| **Bill language / layout** | Tamil or English; Branch bill (A4) or RJM Gold pawn ticket | English |

> A change in these settings shows on the **next print** - including reprints of old loans (Duplicate Bill), because the bill is drawn fresh each time.
