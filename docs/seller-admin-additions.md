# What to add in the SELLER / DEVELOPER admin panel (separate site)

Audience: our own team (not customers). The customer app (Smart Voice) must not show any of this.
Goal: everything technical, money-related and cross-company lives here.

## 1. Companies
- List all companies: name, plan, status (trial / active / paused), minutes used, last activity, owner email.
- Actions: create company, pause/resume, delete (with confirm), `Log in as company` (support mode with a visible banner and audit log).
- Per-company switches: allowed features (campaigns, CRM link, recordings, Arabic/Hindi), max agents, max users, max concurrent calls.

## 2. Plans and billing
- Create/edit plans: price, included minutes, extra minute price, limits.
- Assign plan, start/end trial, add free minutes, apply discount.
- Invoices per company, payment status, unpaid list, send reminder.

## 3. Phone numbers
- Number stock (all numbers we own): provider, country, monthly cost, status (free / assigned).
- Assign / unassign a number to a company.
- Handle `Request setup` from the customer app (queue with status: new, in progress, done) and notify the customer when done.
- SIP trunk / engine setup done here, never by the customer.

## 4. Voice engines and keys
- Engines (Retell, Vapi, 3CX Call Control, etc.): API keys, status, fallback order.
- Cost per minute per engine and per voice; our price vs cost -> margin report.
- Voice library: enable/disable voices for all or for specific companies.

## 5. Usage and money
- Total minutes, calls, success rate across all companies; per company breakdown.
- Cost (engine) vs income (customer billing) vs margin by day/month.
- Export to Excel.

## 6. System health
- Live calls now, failed calls, error rate, engine up/down, webhook failures, queue size.
- Alerts (email/Slack) when an engine is down or error rate is high.
- Logs viewer filtered by company and call ID.

## 7. Compliance (system-wide)
- DNCR screening status, data-processing agreements per company, consent records.
- Calling-hour rules per country (UAE defaults).
- Audit log of every admin action (who, what, when).

## 8. Developer tools (moved out of the customer app)
- Pages currently in the customer app that belong here: `Developers` (API keys, webhooks, docs), `Calling PCs`, `Linked devices`.
- Per-company API keys and webhook logs.

## 9. Support
- Company notes, ticket list, `Send message to company`, announcements banner shown inside the customer app.

## 10. Access
- Our staff roles: Owner, Support, Billing, Developer, each with limited menu.
- 2-factor login, separate sign-in from the customer app.
