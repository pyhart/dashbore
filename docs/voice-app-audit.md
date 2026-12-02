# Smart Voice app audit (voice.app.7strokes.ae)

Checked as if I am the company receiving this product. Plain English. Main problems only.
Checked pages: Overview, Lists, Agents, Campaigns, Dialer, Phone numbers, Developers, plus the menu.

---

## A. The 5 biggest problems (fix these first)

1. **There is no way to call one number to test.** A new customer wants to type their own phone number and hear the agent call. The Dialer page just says "No campaign to call yet" and sends them to Campaigns. They have to make a list, then a campaign, just to test one call. Missing: a big "Test call" box on the Overview page (phone number + choose agent + "Call me now").
2. **The screen is pushed to the left.** On a wide screen, content sits on the left and the right half is empty (seen on Lists, Phone numbers, Dialer). It looks broken. Content must be centred or fill the screen.
3. **Text is too small and too light.** Page descriptions, table headers, form labels and the left menu are tiny and grey. Many people cannot read them. Body text should be at least 16px, labels 14px or more, with strong contrast.
4. **The menu is hard to understand.** The names are not in the order a person works (see section B).
5. **Some pages are blank or show wrong numbers** (see section D). The customer will think the product is broken.

---

## B. Menu and navigation problems

- Menu groups are named "Build", "Data", "Calls", "Admin". A non-technical person does not know what "Build" or "Data" means. Use simple words (example below).
- Groups are closed by default. You must click each one to see what is inside. Show everything open, or use fewer items.
- "Voices" and "Phone numbers" are under "Build". Phone numbers is a setup step, not "building".
- "Lists" is under "Data" and "Campaigns" is under "Calls". To start calling you jump between two groups.
- Too many items (16 pages). A company owner needs about 7.
- The top bar has too many small things: a search box ("Go to a page" with Ctrl K), a grid icon, company name, bell with number, language, "Colours: Light", profile. Most people never use these. Keep: company, bell, profile.
- The bell shows "3" warnings but the warnings are hidden inside a small popup.
- Page title says "Smart Voice / Lists" in tiny text. The page name should be big.
- The "Developers" page is inside "Admin". A normal company should never see it (see section E).

**Suggested simple menu (what a company should see):**

1. Home (Overview)
2. Make a call (test call + one-time call)
3. My agents (agents, voices)
4. Contacts (lists, do-not-call list)
5. Campaigns (call many people)
6. Call history (call logs + reports)
7. Settings (company, users, phone numbers, plan and usage)

---

## C. Dashboard (Overview) problems

- The first thing seen is a big blue box with four zeros. A new user does not know what to do next.
- No "Start here" steps. It should say: 1) Create agent  2) Add phone number  3) Test call  4) Upload list  5) Start campaign, with ticks when done.
- No test-call button (see A1).
- Wrong numbers: the top says "0 calls" and "Calls in the last 30 days" shows zero, but "Latest calls" below lists 8 calls from 25 and 26 November. These numbers disagree.
- "Agents this month" says "No calls yet" although Rekha made calls.
- The call table (When / Direction / Number / Called by / Status / Outcome / Length) is squeezed and tiny.
- Words like "Out", "Test", "Ended", "Failed" are not explained. Why did a call fail? There is no reason shown.
- The two bottom cards "Call through programs not set up" and "Control a PC and call" are confusing technical text (3CX, voice engine, Call Control). The user asked that "build" things go at the bottom, and these cards are in the way. Hide them from normal companies.
- The "Reports / Dialer / Campaigns" buttons at the top right are small and have no explanation.

---

## D. Page by page problems

**Lists (the page you gave me)**
- Does not show what the Excel/CSV file should look like. It only says "the first row must hold the column names". Which names? Which one is the phone number? Missing: a "Download sample file" button and a table showing columns (Name, Phone, Company...) and the phone format (+971...).
- No way to add one number by typing it. Only file upload.
- Two buttons ("Choose a file" and "Upload") plus a drag box is confusing. After choosing a file, nothing tells you what to do next.
- "Linked sheets and CRMs" has words like "any CRM with an API". Non-technical people do not know "API".
- The table has the headings but empty rows say only "No lists yet." Add a friendly picture and a button.

**Agents**
- The only agent is "Rekha" with the status **Draft**, but it has already made calls. Unclear what Draft means or how to make it Live.
- A red "!" sign appears next to the calling hours with no explanation.
- The agent table has 11 columns (Agent type, Voice, How it calls, Calling days, Calling hours, Calls, Meetings, Last call, Status...). Far too many. Use cards: name, what it does, on/off switch, "Test" button.
- "Calls (30 days)" shows 0 but "Last call" is 26 Nov. Wrong.
- Text says "Click a heading to sort; type under it to filter." Too technical.
- "How it calls: Built-in phone (3CX) · 559" means nothing to a normal person.

**Phone numbers**
- Form has technical fields: "Line", "Voice engine", "Number ID at the engine", "License folder". A normal user cannot fill these.
- The note says SIP trunk connection is "done in the engine dashboard for now". That means the user has to leave the product to finish setup. Not acceptable for a customer.
- The warning "No outgoing phone number is set up" shows in the bell, but the page offers no simple "Get a number" or "Use my number" button.
- Number is shown as a grey placeholder, easy to confuse with real text.
- Form shows on a page that otherwise lists numbers; it is long and tiny.

**Campaigns**
- The "New campaign" form has many technical options at once: "Who calls", "Tries per record" (1,2,3,4,5,6,8,10), "Wait before calling again", "Wait between calls (auto)", Team, Script. Too many choices before the user understands the basics.
- "Tries per record" and "record" are developer words. Say "How many times to try each person".
- Script box shows `{name} {company} {agent}` with no example.
- "Team: Nobody ticked: everyone who may use the dialer." is confusing.
- No Start / Pause / Stop explanation, and no "Preview what the call will sound like".

**Dialer**
- Empty page, one sentence, one button. Says "A supervisor makes one". Normal company owner is the supervisor, so this tells them nothing.

**Developers**
- Page loaded with an empty main area (no content at all) when I opened it. Either broken or shows nothing. Should not be in a company's menu anyway.

**Phone numbers and Developers sometimes load blank** for a few seconds. Add a "Loading..." message so it does not look broken.

**Not checked in detail (time):** Voices, Call logs, Reports, Do-not-call, Compliance, Calling PCs, Usage and plan, Users, Linked devices. Please give them the same big-text, plain-words check.

---

## E. What the company should and should NOT see

**Company should see (simple):**
- Home, Test call, Agents (create / edit / on-off), Contacts and lists, Campaigns, Call history and reports, Do-not-call list, Settings (their company, users, billing/plan).
- Their own usage and bill, in plain words ("120 minutes used of 500").

**Company should NOT see (developer / seller screen only):**
- "Developers" page, API keys, webhooks.
- "Calling PCs" and "Linked devices" (technical setup).
- Words like 3CX, SIP, voice engine, "Number ID at the engine", license folder.
- Voice engine choice (Retell, Vapi, etc.) and its keys and costs.
- Our cost price vs. their price, our margin.
- Other companies' data.

**We (the seller) need our own separate admin screen, not inside the customer app:**
- List of all companies (create, pause, delete, log in as them to help).
- Plans and prices, free trial, minute limits per company.
- Turn features on/off for each company (e.g. campaigns, CRM link, Arabic).
- Voice engine keys, phone number stock and assigning numbers to companies.
- Total usage, our cost, income, unpaid bills.
- System health: failed calls, errors, which engine is down.
- Compliance for the whole system (DNCR, data agreements).
- Support tools: view a company's calls and errors.

---

## F. Look and feel problems

- Text is very small everywhere; headers and labels are low-contrast grey on white.
- Buttons are small. The main button ("Upload", "Create") should be big and obvious. There are many buttons of the same size and colour so nothing stands out.
- Only one blue colour; warning (red "!") and info look similar.
- Light colour theme is hard on the eyes; "Colours: Light" button is unclear.
- Large empty areas with tiny content (UI pushed left, a lot of empty space on right).
- No help text or "?" icons, no short videos or tour for first-time users.
- Mixed language and words: "People" vs "Voice agent" in campaigns; "Team"; "Supervisor"; not explained.
- The side menu stays on the left and uses small grey sub-items; the active page is hard to see.
- Language options exist (English, Arabic, Hindi) but need testing: Arabic must flip to right-to-left.

---

## G. Missing functions (must have before giving to a company)

1. One-number test call (type a number and call it).
2. Sample Excel/CSV file download, with a clear column list.
3. Simple "Start here" checklist.
4. A "Make agent live" button and clear Draft / Live status.
5. Listen to a call recording and read the transcript from the call history (check it exists and is easy).
6. Call fail reason in plain words ("Number busy", "No answer", "Invalid number").
7. Export call history to Excel.
8. Simple way to get or connect a phone number without leaving the app.
9. Seller admin panel (section E).
10. Help button or chat for support.

---

## H. Print and report problems

- Not tested in detail. Reports and call logs should have: a clear "Print" and "Download PDF/Excel" button, a date range chooser, and print layout without the menu. Please check these on the Reports and Call logs pages.

---

## Suggested order of work

1. Centre the layout and make all text bigger.
2. Simplify the menu to 7 items.
3. Add "Start here" checklist and "Test call" to the Overview.
4. Fix wrong numbers (0 calls vs. listed calls) and blank Developers/Phone numbers pages.
5. Add sample file + format info on Lists.
6. Hide developer and technical pages from companies.
7. Build the separate seller admin panel.

---

## I. How to make it easy to use (learning from the Water Adventure admin panel)

I read the example admin panel on GitHub (admin-panel folder of water-adventure). It is easy because it follows a few simple rules. Our voice app should copy the same rules.

**What the example does well**

1. **One flat menu, no folders.** 12 items, each with an icon and one plain word (Dashboard, Deals, Leads, Contacts, Calendar, Invoices, Payments, Settings). Nothing is hidden inside "Build" or "Data". Our app hides pages inside 4 closed folders.
2. **Words from the person's own job.** "Bookings", "Guests", "Bills". No tech words. Our app says "voice engine", "3CX", "tries per record".
3. **Dashboard = 6 big number cards + one chart + "what needs me now" list.** Total bookings, revenue, confirmed, pending... then pending requests. You open it and know what is happening.
4. **A board with columns you drag across** (New Request -> Slot Check -> Payment Link Sent -> Confirmed -> Completed). The steps are in plain words and visible at once.
5. **Click a row, a side panel slides in.** You edit without leaving the page, so you never get lost.
6. **One-click actions.** "Turn a lead into a booking in one click." "Message everyone on WhatsApp at once."
7. **Test / Live switch** on the payment page. Easy for non-tech people to be safe.
8. **Settings are simple:** upload logo, choose currency, VAT %, change password.
9. **Search with Ctrl+K, bell with notifications, and a menu that turns into a button on mobile.**
10. **A README that says "what can you do" in one line per page** and gives login and steps. Our app has no help at all.

**What we should change in the voice app (UI)**

| Now | Change to |
|---|---|
| 4 closed menu folders, 16 pages | One flat menu, 7 items with icons (see section B) |
| UI squeezed to the left | Centre the content, max width about 1200px, same card style on every page |
| Tiny grey text | Body 16px, labels 14px+, headings 24px+, dark text on white |
| Tiny buttons, all same | One big colour button per page for the main action, others outline |
| Top bar with 7 small items | Logo, search, bell, profile only. Move language and colour theme into the profile menu |
| Tables with 10+ columns | Cards or 4-5 columns, click a row to open a side panel |
| Zero-filled dashboard | 4-6 big cards + "Start here" checklist + "Needs your attention" list |
| Tech setup forms | Short forms: 3-4 fields, "Advanced" folder hidden by default |

**New simple flow for a first-time company (the "how do I use it" answer)**

1. Home shows a 5-step checklist: Create agent, Add phone number, Make a test call, Add contacts, Start campaign.
2. Big card at the top of Home: **"Call a number now"** - type phone number, pick agent, press **Call**. Shows live status (Ringing, Talking, Ended) and then the result and the recording.
3. "My agents": cards with a name, one line "what it does", Live/Draft switch, and a Test button.
4. "Contacts": big "Upload Excel" button, a "Download sample file" link, and an "Add one person" form.
5. "Campaigns": a board like Deals: Draft -> Running -> Paused -> Finished. Start / Pause buttons are big.
6. "Call history": one table, filter by date and result, buttons Print and Download Excel.
7. "Settings": company name, logo, language, team members, phone numbers, plan and usage. Technical things are hidden.

**Excel / CSV format to show on the Contacts page (so nobody has to guess)**

| Name | Phone | Company | Notes |
|---|---|---|---|
| Ahmed Ali | +971501234567 | ABC Trading | Interested in demo |

- First row = column names. Phone must start with + and country code.
- Only Phone is required. Max 10 MB / 50,000 rows.
- Add a "Download sample file" button and show these 4 rows on the page.

**Two screens, two roles (like the example's separate admin panel)**

- **Company screen** (what we described above): simple, 7 items, no technical words.
- **Our seller screen** (separate address, e.g. admin.voice...): Companies, Plans and limits, Phone numbers stock, Engine keys and costs, Usage and income, System health, Support. Customers never see this.

**Quick wins (can be done in one day)**

1. Centre the layout and enlarge the fonts.
2. Replace the four menu folders with a flat menu.
3. Add the "Call a number now" card to Home.
4. Add the sample file and format table to Lists/Contacts.
5. Rename technical words (see section D).
6. Hide Developers, Calling PCs and Linked devices from company users.

---

## J. Two design rules from the owner (apply everywhere)

**1. Colours: no rainbow.**
- Use one main colour (the dark blue already in the app) plus black, white and light grey.
- Only add red for errors/danger and green for "done/live". Nothing else.
- Cards, icons, charts and badges all use the same blue or grey. No orange, purple, yellow or teal icon tiles (the Overview cards and the colourful top banner should go).
- Main button = solid blue. Other buttons = white with a grey border.
- Keep the example's clean card look (white card, thin border, soft shadow), but not its many colours.

**2. Words: no long explanations.**
- Remove the grey description line under every page title and card header. Example: "Each agent is one automated caller with its own purpose... Click a heading to sort; type under it to filter." -> delete.
- A header is just the title: "Agents", "Lists", "Campaigns".
- Keep text only where it stops a mistake: the format of a phone number, the file size limit, an error message.
- Buttons say the action in 1-3 words: "New agent", "Upload", "Call now".
- Empty page = one short line + one button ("No agents yet" + "New agent"). Not a paragraph.
- If something needs explaining, use a small "?" icon that shows the text only when clicked.
- Go through every page and cut each text block to one short line or remove it.
