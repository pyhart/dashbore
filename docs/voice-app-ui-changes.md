# TASK: UI/UX overhaul of Smart Voice (customer app)

Target: https://voice.app.7strokes.ae (hash routes `#/overview`, `#/agents`, ...).
Audience: non-technical company staff (owner, receptionist, sales rep). Must be usable with no training.
Scope: UI/UX only. Do NOT change backend, API contracts, data models or call logic. Where a missing function is needed, it is marked `[NEW FN]` in section 10 and should be implemented using existing endpoints where possible.
Reference style: clean CRM admin panel (flat icon sidebar, stat cards, slide-over panels, boards). See https://github.com/s1mple-2410/water-adventure/tree/main/admin-panel (`components/crm/CrmShell.tsx`, `DashboardClient.tsx`) for structure only. Do NOT copy its colours.

---

## 0. Global rules (apply to every page)

### 0.1 Layout
- BUG: the app content is pushed to the left; right side empty on wide screens. Fix.
- Shell = fixed left sidebar (240px) + main area. Main content wrapper: `max-width: 1200px; margin: 0 auto; padding: 32px 24px;`. Centre it in the space right of the sidebar.
- Must work at 1280, 1440, 1920 widths and on mobile (sidebar collapses to hamburger under 900px).
- All pages use the same card component: white background, 1px border `#E5E7EB`, radius 12px, soft shadow `0 1px 3px rgba(0,0,0,.06)`, padding 24px, gap 24px between cards.

### 0.2 Typography (accessibility, hard requirement)
- Base font size 16px. Nothing below 14px anywhere (no 11/12/13px text).
- Page title (h1): 28px / 600. Card title (h2): 20px / 600. Body: 16px / 400. Table text: 15px. Labels: 14px / 500.
- Text colour `#111827` (body), `#4B5563` (secondary, never lighter than this). Contrast ratio ≥ 4.5:1.
- Line height 1.5. Font: system sans (Inter if already loaded).
- Click/tap targets ≥ 44px high. Buttons: 44px high, 16px text, 20px horizontal padding.

### 0.3 Colour (NO rainbow palette)
Use only:
| Token | Value | Use |
|---|---|---|
| `--primary` | existing dark blue (keep current brand blue) | main button, active menu item, links, chart lines |
| `--text` | `#111827` | text |
| `--muted` | `#4B5563` | secondary text |
| `--border` | `#E5E7EB` | borders |
| `--bg` | `#F9FAFB` | page background |
| `--surface` | `#FFFFFF` | cards |
| `--success` | `#15803D` | live / done only |
| `--danger` | `#B91C1C` | error / failed / delete only |
- Remove: coloured icon tiles on Overview stat cards (orange, green, purple, teal), gradient banner "This month", the pastel gradient blobs in the sidebar background, any other accent colours.
- Warning/pending states use grey badge, not yellow/orange.
- Charts: one series = primary blue, second series = grey `#9CA3AF`.
- Status badges: Live/Done = green text on light green; Failed/Error = red text on light red; everything else = grey. Always include text, never colour alone.
- Main button: solid `--primary`, white text. Secondary button: white, 1px `--border`, `--text`. Danger button: white with red text, red fill only in confirm dialog.
- Remove the "Colours: Light" top-bar button. Light theme only.

### 0.4 Copy (NO over-explaining)
- Delete the grey description sentence under every page title and every card header. Header = title only.
- Keep text only where it prevents a mistake: phone format, file size limit, error messages, empty states.
- Button labels: verb, 1–3 words (`New agent`, `Upload`, `Call now`, `Start`, `Pause`, `Save`).
- Empty state = one line + one button. Example: `No agents yet` + `[New agent]`. Max 8 words.
- Extra help goes behind a `?` icon (click to open a small popover). Never inline paragraphs.
- Replace technical words (see glossary in 0.5).

### 0.5 Word glossary (find/replace in all UI strings, all 3 languages en/ar/hi)
| Current | Replace with |
|---|---|
| Voice engine | (hide; see section 8) |
| Number ID at the engine | (hide in Advanced) |
| License folder | Licence document |
| Tries per record | Tries per person |
| Wait before calling again | Wait before retry |
| Wait between calls (auto) | Pause between calls |
| Record / records | Person / people |
| Supervisor | Manager |
| Built-in phone (3CX) · 559 | Phone line |
| Control a PC and call | (hide, Advanced) |
| Call through programs not set up | (remove card) |
| Linked sheets and CRMs / any CRM with an API | Connect Google Sheet or CRM |
| Outcome: Test | Test call |
| Direction: Out / In | Outgoing / Incoming |
| Draft | Not live |
| Ended | Completed |

### 0.6 Loading and errors
- Every page shows a skeleton or "Loading…" text while data loads. Currently `#/developers` and `#/numbers` render a blank `<main>` for several seconds.
- Failed API call = red inline message + `Try again` button. Never a blank page.
- Success actions show a small toast (3s, bottom-right).

---

## 1. Navigation (sidebar + top bar)

### 1.1 Sidebar: replace 4 collapsible groups with ONE flat list
Remove groups `Build`, `Data`, `Calls`, `Admin`. New menu (icon + label, 18px text, icon 22px, row height 48px, active row = light blue background + primary text + left 3px bar):

| # | Label | Route | Notes |
|---|---|---|---|
| 1 | Home | `#/overview` | was Overview |
| 2 | Make a call | `#/dialer` | was Dialer; now has test call (section 3) |
| 3 | Agents | `#/agents` | voices become a tab inside Agents |
| 4 | Contacts | `#/lists` | was Lists; DNC becomes a tab |
| 5 | Campaigns | `#/campaigns` | |
| 6 | Call history | `#/calls` | Reports becomes a tab |
| 7 | Settings | `#/settings` | tabs: Company, Team, Phone numbers, Plan and usage, Compliance |

Routes to keep working as redirects/tabs (do not 404): `#/voices` -> Agents "Voices" tab; `#/numbers` -> Settings "Phone numbers" tab; `#/reports` -> Call history "Reports" tab; `#/dnc` -> Contacts "Do-not-call" tab; `#/compliance` -> Settings "Compliance" tab; `#/users` -> Settings "Team" tab; `#/usage` -> Settings "Plan and usage" tab.

Hide from company users (role-gate by existing role flag; show only to internal/dev role): `#/pcs` (Calling PCs), `#/developers`, `#/devices` (Linked devices). Do not delete the pages.

Sidebar bottom: user name + `Sign out`. Remove the pastel gradient background. Brand block at top: logo + "Smart Voice" only; remove subtitle "Calls · UAE rules".

### 1.2 Top bar
Keep only: page title (left), global search (keep Ctrl K but placeholder `Search`), bell, profile avatar menu.
Move into profile menu: language select, company switcher, `Linked devices` (dev only), Sign out.
Remove from top bar: the grid "NSwise modules" icon (move to profile menu as "Other apps"), company dropdown, language select, colour button.
Remove the small breadcrumb text above the page title ("Smart Voice / Lists").

### 1.3 Bell
- Badge shows a count. Clicking opens a list with 3 lines max per item and a `Fix` link that goes to the exact page/tab.
- Current warnings: DNCR screening not confirmed -> `Settings > Compliance`; No outgoing number -> `Settings > Phone numbers`; Data-processing agreements missing -> `Settings > Compliance`.

---

## 2. Home (`#/overview`)

Layout top to bottom:
1. Title `Home`. No subtitle. Greeting removed or reduced to `Hello, {name}`.
2. **Card "Call a number now"** (see section 3.1 component). Full width, first thing on the page.
3. **Card "Get started"** (checklist, shown until all 5 are done, then collapses): 
   1. Create an agent -> `#/agents`
   2. Add a phone number -> `Settings > Phone numbers`
   3. Make a test call -> scrolls to card 2
   4. Add contacts -> `#/lists`
   5. Start a campaign -> `#/campaigns`
   Each row: checkbox (auto-ticked from existing data), label, `Go` button. Progress text `2 of 5 done`.
4. **Stat cards row** (4 cards, all same style, no coloured icons): Calls today, Connected, Meetings booked, Callbacks due. Number 32px bold, label 14px. Remove "Live calls", "Minutes" from this row (live calls = small badge in page header when > 0).
5. **Card "Calls, last 30 days"**: single line chart, primary blue. Grey line for connected. Y axis integers only.
6. **Card "Latest calls"**: table, 5 rows, columns: Time, Number, Agent, Result, Length. `View all` link. Row click opens side panel (section 9).
7. Remove: gradient "This month" banner, "Results this month" card, "Agents this month" card, bottom cards "Call through programs not set up" and "Control a PC and call". 

BUG to fix (data): stat cards and chart show 0 calls while "Latest calls" lists 8 calls dated 25–26 Nov 2026. Cards must be computed from the same data as the list. Also `Agents` table column "Calls (30 days)" shows 0 although "Last call" is 26 Nov 2026. Verify the date window and timezone (UAE, UTC+4) used by the stats queries.

---

## 3. Make a call (`#/dialer`)  **[NEW FN: single-number call]**

### 3.1 "Call a number now" component (also embedded on Home)
Fields (one row on desktop):
- `Phone number` input, placeholder `+971 50 123 4567`. Accept spaces; normalise to E.164 on submit. Validate: starts with `+`, 8–15 digits. Inline error `Enter the number with country code, like +971501234567`.
- `Agent` select (default = first live agent; if none, show `Create an agent` link instead).
- `Call now` primary button (disabled until valid).
- Link under the field: `Use my own number` -> fills the logged-in user's phone from profile if set, else opens profile to add it.
On submit: create a one-off call using the existing "test call" path (calls already exist with outcome "Test" in the data, so an endpoint/flow exists; reuse it). Do NOT require a list or campaign.
After submit show a live status card replacing the form: `Calling…` -> `Ringing` -> `Talking 0:42` -> `Completed`. Buttons: `Hang up` (while active), `Call again`, `Open details`.
After the call: show Result, Length, and link to recording + transcript if they exist.
Compliance: reuse existing DNC and calling-hours checks; if blocked show the reason in plain words (`This number is on the do-not-call list`, `Outside calling hours 09:00–20:00`) with a `Call anyway (test)` override only if the existing system allows test calls to bypass.

### 3.2 Dialer page (agent/human calling from campaigns)
Keep the existing dialer UI for campaign calling, but place below the single-call card. If no campaign: show one line `No campaign running` + `[Start a campaign]`. Remove the sentence "A supervisor makes one under Campaigns…".

---

## 4. Agents (`#/agents`)

- Title `Agents`, primary button `New agent` (top right).
- Tabs: `Agents` | `Voices` (move `#/voices` content here).
- Replace the 11-column table with **cards (grid, 3 across on desktop)**. Each card: agent name (20px), one-line role (e.g. `Sales, outgoing, English`), status switch `Live / Not live`, small stats line `12 calls · 3 meetings` (last 30 days), buttons `Test call` (opens section 3.1 with this agent preselected) and `Edit`.
- Remove columns/visible text: How it calls, Calling days, Calling hours, Last call, red `!`, emoji in agent type. These move to the Edit page under `Advanced`.
- Agent status: current "Draft" must be renamed `Not live`, and the switch must make it live. Show a tooltip `?` only if switch is blocked and say why (`Add a phone number first`).
- Remove helper sentence "Each agent is one automated caller… Click a heading to sort…".
- Edit agent page: group fields in 4 collapsible sections: `Basics` (name, language, voice, purpose), `Script` (what the agent says), `When to call` (days, hours), `Advanced` (phone line, engine options). Only `Basics` open by default. Sticky bottom bar with `Save` + `Cancel`.

---

## 5. Contacts (`#/lists`)

- Title `Contacts`. Tabs: `Lists` | `Do-not-call` (move `#/dnc`).
- Top card actions (3 buttons in a row): `Upload file` (primary), `Add one person`, `Connect Google Sheet or CRM`.
- Upload flow: single click `Upload file` opens a modal with drop zone + `Download sample file` link. Remove the separate `Choose a file` + `Upload` + optional name form on the page. Name field inside modal, default = file name.
- After choosing a file: show preview of first 5 rows, a column-mapping dropdown per column (Name / Phone / Company / Notes / Skip), auto-detect by header name, and a `Phone` required check. Button `Import {n} people`.
- Show format help as a small table inside the modal (not on the page):

| Name | Phone | Company | Notes |
|---|---|---|---|
| Ahmed Ali | +971501234567 | ABC Trading | Interested in demo |

  Rules (3 bullets max): first row = column names; Phone needs `+` and country code; only Phone is required; max 10 MB / 50,000 rows.
- Provide a downloadable `sample-contacts.xlsx` and `sample-contacts.csv` with the 4 columns and 3 example rows (use +9715XXXXXXXX fake numbers).
- Lists table columns: Name, People (count), Source, Added, `…` menu. Empty state: `No lists yet` + `[Upload file]`.
- `Add one person` modal: Name, Phone (same validation as 3.1), Company, then `Add and call` / `Add`.
- Remove sentence "Bring records in from a Google Sheet, HubSpot, Zoho CRM, Pipedrive or any CRM with an API. Results go back to the same records." Replace with the card title `Connected sheets and CRMs` and a list/empty state.

---

## 6. Campaigns (`#/campaigns`)

- Title `Campaigns`, primary `New campaign`.
- Main view: board with 4 columns `Draft`, `Running`, `Paused`, `Finished` (cards draggable only if existing API supports status change; otherwise static columns). Card: name, agent, list name, progress bar `120 / 500`, button `Start` or `Pause`.
- New campaign = 3-step modal wizard (step indicator at top):
  1. **Who and what:** Name, Who calls (`Voice agent` | `My team`), Agent (or Team members), Contact list.
  2. **Script:** textarea + insert chips `{name}` `{company}` `{agent}` and one example line underneath. Button `Preview`.
  3. **Schedule:** Calling days and hours, `Tries per person` (1–5, default 2), `Wait before retry` (default 2 hours). Anything else (`Pause between calls`, numbers like 8 and 10 tries, `No limit`) goes under a closed `Advanced` section.
- Final step shows a one-line summary + `Start now` (primary) and `Save as draft`.
- Remove current single long form and the text "Nobody ticked: everyone who may use the dialer."; replace with default `Everyone on the team` checked.

---

## 7. Call history (`#/calls`) and Reports

- Title `Call history`. Tabs: `Calls` | `Reports`.
- Filters row (one line): date range, agent, result, search by number. Buttons: `Download Excel`, `Print`.
- Table columns: Time, Number, Agent, Direction, Result, Length. Result is a badge (rules in 0.3). Failed calls show a plain-language reason in the side panel (Busy, No answer, Invalid number, Blocked by do-not-call, Network error).
- Click row -> side panel (section 9).
- Print: add `@media print` CSS: hide sidebar, top bar and buttons; show company name, date range and table; A4; table fonts 12pt min.
- Reports tab: 3 cards only (Calls per day chart, Results breakdown, Meetings booked) + same date filter and `Download PDF` / `Download Excel`.

---

## 8. Settings (`#/settings`) — tabs

`Company` | `Team` | `Phone numbers` | `Plan and usage` | `Compliance`

- **Company:** name, logo upload, language, time zone, currency, VAT %. 
- **Team:** list of users with role badge, `Add user` button (modal: name, email, role).
- **Phone numbers:** list (Number, Label, Used by agent, Status) + `Add number`. Simplify form to: `Number`, `Label`, `Agent for outgoing calls`, `Agent for incoming calls`. Move `Line`, `Voice engine`, `Number ID at the engine`, `License folder` under `Advanced` (closed). Remove the text "Connecting your own SIP trunk is done in the engine dashboard for now…" from the customer view; if setup still needs manual step, replace with a `Request setup` button that notifies the seller admin (see seller doc). Placeholder text must look like a placeholder (light) and show an example `+971 4 123 4567`.
- **Plan and usage:** one card: plan name, minutes used `120 of 500` with a single progress bar, renewal date. No technical metrics.
- **Compliance:** checklist with 3 items from the bell warnings (DNCR screening, outgoing number registered, data agreements), each with status badge and a `Confirm` / `Fix` button.
- Hide voice-engine selection, engine keys and engine costs from company users completely.

---

## 9. Side panel (new shared component)

- Slide-over from right, 480px, used for: call details, contact details, agent quick view.
- Header: title + close `X` (Esc also closes). Body sections with 20px titles. Sticky footer for actions.
- Call details content: Number, Agent, Time, Length, Result badge, failure reason (if any), audio player (if recording exists), transcript, `Call again` button.

---

## 10. Missing functions needed by the UI  `[NEW FN]`
Implement with existing backend where possible; if an endpoint is missing, add the smallest one.
1. Single-number call without list or campaign (3.1). Includes live status polling (or reuse WebSocket).
2. Contacts: `Add one person`, download sample file, import preview + column mapping.
3. Agent `Live / Not live` toggle persisted, with a reason when blocked.
4. Home "Get started" checklist state derived from existing data (agent exists, number exists, any call, any list, any campaign).
5. Call history Excel export and print stylesheet.
6. Failure reason string on each failed call (map existing error codes to the plain list in section 7).
7. `Request setup` button for phone numbers that notifies the seller admin.
8. Role-gating: hide `Calling PCs`, `Developers`, `Linked devices`, voice-engine fields for company roles.
9. Fix stats date range/timezone bug (section 2).

---

## 11. Accessibility and i18n checklist
- Keyboard: all menu items, buttons, modals reachable by Tab; visible focus ring (2px primary outline); Esc closes modals and panels.
- Every icon-only button has `aria-label`.
- Arabic: `dir="rtl"` flips sidebar to the right, tables and charts mirrored; test every page.
- Hindi and Arabic strings for all new/renamed labels.
- Numbers shown with thousands separator; dates as `26 Nov 2026, 00:04` in UAE time.

---

## 12. Acceptance checklist (agent must verify before finishing)
- [ ] Content centred at 1440 and 1920 widths; no empty right half.
- [ ] No text smaller than 14px; body is 16px. Check with a script over `getComputedStyle`.
- [ ] Only the colours in 0.3 appear (grep CSS for other hex values; remove gradients).
- [ ] No grey description line under any page or card title.
- [ ] Sidebar has exactly 7 items, flat, with icons. Old routes still resolve.
- [ ] A new user can place a test call to their own number from Home in ≤ 3 clicks.
- [ ] Uploading a sample file from Contacts works end to end with preview and mapping.
- [ ] Home numbers match the Latest calls list.
- [ ] No blank page while loading; errors show a retry button.
- [ ] Company users cannot see Developers, Calling PCs, Linked devices, engine fields.
- [ ] Print of Call history shows no menu.
- [ ] Arabic RTL looks correct on all 7 pages.
