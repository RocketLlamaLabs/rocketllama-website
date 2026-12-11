// POST /api/phone/call-token: a short-lived login for calling from the browser.
//
// This workspace has its own Telnyx credential connection ("Rocket Llama Labs
// admin workspace") and its own outbound voice profile. Each signed-in
// teammate gets their own telephony credential on it, tagged "netlify-crm".
// Nothing here is shared with any other phone system on the account.
import { getEnv, guard, json, telnyx, wrap, PhoneError } from "../lib/phone.mjs";

const TAG = "netlify-crm";
const DEFAULT_CONNECTION_NAME = "Rocket Llama Labs admin workspace";

let connectionCache = null;

async function connectionId(key) {
  const fromEnv = getEnv("TELNYX_CREDENTIAL_CONNECTION_ID");
  if (fromEnv) return fromEnv;
  if (connectionCache) return connectionCache;
  const res = await telnyx(key, "/credential_connections", { query: { "page[size]": 100 } });
  const match = (res.data || []).find((c) => c.connection_name === DEFAULT_CONNECTION_NAME && c.active !== false);
  if (!match) {
    throw new PhoneError(503, "No calling connection found. Set TELNYX_CREDENTIAL_CONNECTION_ID on this Netlify site.", "no_connection");
  }
  connectionCache = String(match.id);
  return connectionCache;
}

export default wrap(async (req, context) => {
  const { key, user } = guard(req, context, { method: "POST" });
  const conn = await connectionId(key);
  const name = `rll admin workspace ${user.id}`.slice(0, 64);

  const found = await telnyx(key, "/telephony_credentials", {
    query: { "filter[tag]": TAG, "filter[name]": name, "page[size]": 25 },
  });
  let cred = (found.data || []).find((c) => c.name === name && String(c.connection_id) === conn && !c.expired);
  if (!cred) {
    const made = await telnyx(key, "/telephony_credentials", {
      method: "POST",
      body: { connection_id: conn, name, tag: TAG },
    });
    cred = made.data;
    console.log(`[phone] created calling credential for ${user.email || user.id}`);
  }
  const token = (await telnyx(key, `/telephony_credentials/${cred.id}/token`, { method: "POST", raw: true })).trim();
  if (!token) throw new PhoneError(502, "Telnyx didn't return a calling token.", "no_token");
  return json({ ok: true, token });
});

export const config = { path: "/api/phone/call-token" };
