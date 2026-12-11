# Llama Labs CRM: Netlify preview builds

Two standalone sites, each one `index.html` with nothing to build or install:

| Folder | What it is | Who it's for |
| --- | --- | --- |
| `admin/` | Llama Labs CRM, admin workspace: dashboard, leads, contacts, conversations, calendar, tasks, pipeline, client accounts (with client-portal access), reporting, automations, compliance, team, settings | Rocket Llama Labs staff |
| `client/` | Llama Labs client portal: overview, leads, pipeline, appointments, tasks, messages, reports, files, billing, account | One client business |

Both follow the CRM's design rules (`design_guidelines.json` in `rocket-llama-crm`): navy sidebar, emerald accent, Cabinet Grotesk and Inter, light and dark mode, and phone layout.

## Put them on Netlify (no terminal)

1. Go to https://app.netlify.com/drop.
2. Drag the `admin` folder (or `admin.zip`) onto the page. Netlify gives it a URL.
3. Do the same with `client` to get a second, separate site.
4. In each site's **Site configuration → Site details**, rename it (for example `llamalabs-admin`, `llamalabs-portal`). Add a custom domain under **Domain management** if you want one.

Each folder has a `_headers` file that keeps search engines from indexing the site and blocks the page from being embedded in other sites.

## What it does today, and what it doesn't

- **Data is sample data, kept in each visitor's browser** (`localStorage`). Changes stay put across reloads on that browser, but the admin and client sites don't share data, and two people won't see each other's changes. In the admin site, Settings has download and restore for a JSON backup.
- **Nothing is sent.** Messages, calls and automations are logged on the page only. Contacts without consent, or on do-not-disturb, are blocked from messaging, the same rule the real CRM enforces.
- **There's no real sign-in yet.** Anyone with the URL can open it. Until sign-in is connected, keep the URLs private, or turn on Netlify's site password protection (Site configuration → Access & security) if your plan has it.

## Going live later

1. Create the database (Supabase) and copy in the CRM's tables.
2. Add sign-in: admin users for `admin/`, and portal users per client account for `client/`. The admin "Client accounts → Portal users" list is where those invites will come from.
3. Replace the data layer: every read and write goes through `makeStore()` near the top of each file's script, so that's the one place to point at the database.
4. Connect phone, SMS and email providers before turning on any sending.
