# Llama Labs CRM: Netlify preview builds

Two standalone sites. The client site is one `index.html`; the admin site is a page plus a few Netlify Functions for texting and calling:

| Folder | What it is | Who it's for |
| --- | --- | --- |
| `admin/` | Llama Labs CRM, admin workspace: dashboard, leads, contacts, conversations, calendar, tasks, pipeline, client accounts (with client-portal access), reporting, automations, compliance, team, settings | Rocket Llama Labs staff |
| `client/` | Llama Labs client portal: overview, leads, pipeline, appointments, tasks, messages, reports, files, billing, account | One client business |

Both follow the CRM's design rules (`design_guidelines.json` in `rocket-llama-crm`): navy sidebar, emerald accent, Cabinet Grotesk and Inter, light and dark mode, and phone layout.

## Put them on Netlify

- `client/` is static: drag the folder onto https://app.netlify.com/drop, or deploy it with the CLI.
- `admin/` has functions, so deploy it with Git or the Netlify CLI (drag-and-drop doesn't deploy functions). `admin/netlify.toml` publishes `public/` and builds `netlify/functions/`.

Each site has a `_headers` file that keeps search engines from indexing the site and blocks the page from being embedded in other sites.

## What it does today, and what it doesn't

- **Data is sample data, kept in each visitor's browser** (`localStorage`). Changes stay put across reloads on that browser, but the admin and client sites don't share data, and two people won't see each other's changes. In the admin site, Settings has download and restore for a JSON backup.
- **Texting and calling are real in the admin site** once the phone is connected (below). Email and automations are still logged on the page only. Contacts without consent, or on do-not-disturb, are blocked from texts and calls.
- **There's no real sign-in yet.** Anyone with the URL can open it. Until sign-in is connected, keep the URLs private, or turn on Netlify's site password protection (Site configuration → Access & security) if your plan has it.

## Going live later

1. Create the database (Supabase) and copy in the CRM's tables.
2. Add sign-in: admin users for `admin/`, and portal users per client account for `client/`. The admin "Client accounts → Portal users" list is where those invites will come from.
3. Replace the data layer: every read and write goes through `makeStore()` near the top of each file's script, so that's the one place to point at the database.
4. Connect an email provider before turning on email sending.

## Texting and calling (admin site)

Outbound only, from Rocket Llama's own Telnyx numbers. Nothing about the live CRM changes: its webhooks are untouched, so **text replies and incoming calls keep arriving in the live CRM** at crm.rocketllamalabs.com.

To turn it on, in Netlify open the admin site → **Site configuration → Environment variables** and add:

| Key | Value | Notes |
| --- | --- | --- |
| `TELNYX_API_KEY` | A Telnyx API key (Telnyx portal → Account settings → Keys) | Mark it secret; scope: Functions. Paste it yourself; never commit it. |
| `TELNYX_CREDENTIAL_CONNECTION_ID` | Optional | Defaults to the connection named "Rocket Llama Labs CRM softphone". |

Then redeploy. Settings → Phone shows "Live" and lists your numbers.

How it works (all code in this folder was written for this project):

- `netlify/functions/` has four endpoints under `/api/phone/`: `status` (lists your numbers), `sms` (sends one text), `sms-status` (delivery status), `call-token` (a short-lived calling login).
- Every endpoint refuses anyone not signed in through the site's Netlify team login, refuses cross-site requests, and keeps the API key on the server.
- Each teammate gets their own Telnyx calling credential tagged `netlify-crm`, separate from the live CRM's credentials, so incoming calls don't ring here.
- Calls run in the browser using Telnyx's MIT-licensed WebRTC library, kept as a copy in `public/vendor/` with its license notice. Each teammate's default line is set on the Team page.
