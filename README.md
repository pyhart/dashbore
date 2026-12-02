# dashbore

A set of plain-English notes for fixing the Smart Voice dashboard so a normal person can use it without training. It started as a quick look at the app and grew into three documents once the problems piled up.

Smart Voice is a voice AI agent product: you make an agent, give it a phone number, upload a list of people, and it calls them. The features work. The screens don't explain themselves. I opened the app the way a company would on day one, with no help and no manual, and wrote down everything that got in the way.

There's no code in this repo. It's a to-do list written so another person, or another AI agent, can pick it up and start changing things.

## What's in here

| File | What it is |
|---|---|
| [`docs/voice-app-audit.md`](docs/voice-app-audit.md) | The audit. Every mistake I found, page by page, in simple English. |
| [`docs/voice-app-ui-changes.md`](docs/voice-app-ui-changes.md) | The change spec. Exact UI/UX changes to make, written so an AI coding agent can follow it step by step. |
| [`docs/seller-admin-additions.md`](docs/seller-admin-additions.md) | What belongs in our separate seller admin site, not in the customer app. |

## Start here

If you're a person, read the audit first. It's the "why".

If you're an AI agent about to make the changes, skip straight to `voice-app-ui-changes.md`. It's UI and UX only: no backend changes, no changes to how calls work. Anything that needs a new function is marked `[NEW FN]` in section 10 so you can see it before you start.

## The frontend

The `frontend/` folder is the voice-agent dashboard the changes get applied to: React 18, TypeScript, Vite and Tailwind, with zustand for state and recharts for the charts. It's my working copy, so it already has the new icon set (`src/icons/`) and an `Overview` page started.

```bash
cd frontend
npm install
npm run dev
```

Then open the address Vite prints. `npm run build` type-checks and builds for production.

Two things to know. The `.env` files and `node_modules` are not in the repo, so the app needs its own settings to talk to a backend. And the three `.glb` avatar models in `frontend/public/` are big (about 63 MB together), so the first clone takes a moment. The frontend started from an open-source LiveKit voice-agent project, so check its licence before using it commercially.

## The problems, short version

I went in expecting a few rough edges and found the same handful of things everywhere:

- **No way to call one number.** If a company wants to hear the agent call their own phone, they have to build a list, then a campaign. The Dialer page is an empty page that sends you to Campaigns.
- **The screen is pushed to the left.** On a wide monitor the content sits on the left and half the page is empty.
- **The text is tiny and light grey.** Labels, table headers and the menu are hard to read.
- **The menu hides things.** Four closed folders (Build, Data, Calls, Admin) hold 16 pages, and the names mean nothing to someone who doesn't work in IT.
- **The Lists page doesn't say what the file should look like.** No sample file, no column names, no phone format.
- **Some numbers disagree.** Home says 0 calls while the call list right below it shows 8.
- **Technical words everywhere.** 3CX, voice engine, "Number ID at the engine", "tries per record".
- **Developer pages are in the customer menu.** Developers, Calling PCs and Linked devices should never reach a company.

## What the fix looks like

Three ideas run through the whole spec.

**One flat menu.** Seven items with icons: Home, Make a call, Agents, Contacts, Campaigns, Call history, Settings. Everything else becomes a tab inside one of them, and the old links still work.

**A "Call a number now" box on Home.** Type a number, pick an agent, press Call. No list, no campaign. Next to it, a five-step "Get started" checklist.

**Calm and readable.** One blue plus black, white and grey. Red only for errors and green only for "live". No rainbow icons. Body text 16px, nothing under 14px. No grey description under every header, and header means just the name of the page.

I took the structure from a simple CRM admin panel: flat sidebar, big stat cards, a side panel that slides in when you click a row. I only copied how it's laid out, not its colours.

## The Excel format

People kept asking what the upload file should look like, so it's in the spec. Only the phone number is required:

| Name | Phone | Company | Notes |
|---|---|---|---|
| Ahmed Ali | +971501234567 | ABC Trading | Interested in demo |

First row is the column names, the phone starts with `+` and the country code, 10 MB and 50,000 rows at most.

## Seller side

Customers should never see engine keys, cost per minute, phone number stock or other companies. That all lives in the separate seller admin site, and `seller-admin-additions.md` lists what to add there: companies, plans, number stock, engine keys, usage and margin, system health, compliance and support.

## How I checked it

I used the live app in a browser and went through Home, Lists, Agents, Campaigns, Dialer, Phone numbers and Developers, plus the whole menu. I didn't get to Voices, Call logs, Reports, Do-not-call, Compliance, Calling PCs, Usage and plan, Users or Linked devices, and I didn't test print or export. The audit says so too. Treat those pages as unchecked.

I also haven't read the app's source code, so the spec names routes and screens, not files. Whoever makes the changes will have to find the matching components.

## Acceptance checklist

The last section of the spec is a checklist to tick before calling it done: content centred, no text under 14px, only the allowed colours, seven menu items, a test call in three clicks, Home numbers matching the call list, no blank pages while loading, developer pages hidden from companies, and Arabic right-to-left working on every page.
