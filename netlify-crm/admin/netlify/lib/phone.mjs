// Shared helpers for the Llama Labs phone functions (texting and calling
// through the Telnyx REST API). Written for this project.
//
// Every function:
//   - refuses callers who are not signed in through the site's Netlify team
//     login (context.user), so the phone can't be used if the site is ever
//     made public by mistake;
//   - refuses cross-site requests (Origin must match the site);
//   - reads the Telnyx key from the TELNYX_API_KEY environment variable,
//     which is never sent to the browser.

const TELNYX = "https://api.telnyx.com/v2";

export class PhoneError extends Error {
  constructor(status, message, code = "error") {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export function getEnv(name) {
  const v = globalThis.Netlify?.env?.get(name) ?? process.env[name];
  return typeof v === "string" && v.trim() ? v.trim() : null;
}

/** Signed-in Netlify user, same-origin request, and a configured key. */
export function guard(req, context, { method }) {
  if (req.method !== method) throw new PhoneError(405, `Use ${method}.`, "method");
  if (!context?.user?.id) {
    throw new PhoneError(401, "Sign in with your Netlify team login to use the phone.", "signin");
  }
  const origin = req.headers.get("origin");
  if (origin) {
    let ok = false;
    try { ok = new URL(origin).host === new URL(req.url).host; } catch { ok = false; }
    if (!ok) throw new PhoneError(403, "Requests must come from the CRM itself.", "origin");
  }
  if (method === "POST" && !(req.headers.get("content-type") || "").includes("application/json")) {
    throw new PhoneError(415, "Send JSON.", "content_type");
  }
  const key = getEnv("TELNYX_API_KEY");
  if (!key) throw new PhoneError(503, "The phone isn't connected yet: TELNYX_API_KEY is not set on this Netlify site.", "not_configured");
  return { key, user: context.user };
}

export async function telnyx(key, path, { method = "GET", body, query, raw = false } = {}) {
  const url = new URL(TELNYX + path);
  for (const [k, v] of Object.entries(query || {})) url.searchParams.set(k, String(v));
  const res = await fetch(url, {
    method,
    headers: {
      authorization: `Bearer ${key}`,
      accept: raw ? "*/*" : "application/json",
      ...(body ? { "content-type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    let detail = "";
    try {
      const j = await res.json();
      const e = j?.errors?.[0];
      detail = [e?.title, e?.detail].filter(Boolean).join(": ");
      if (e?.code) detail = `${detail} (Telnyx ${e.code})`;
    } catch { /* not JSON */ }
    const status = res.status === 401 || res.status === 403 ? 502 : res.status >= 500 ? 502 : 400;
    throw new PhoneError(status, detail || `Telnyx answered ${res.status}.`, `telnyx_${res.status}`);
  }
  return raw ? res.text() : res.json();
}

/** Accepts common US/Canada formats and returns +1XXXXXXXXXX, or null. */
export function toE164(input) {
  const digits = String(input || "").replace(/\D/g, "");
  let d = digits;
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  if (d.length !== 10) return null;
  // Area code and exchange can't start with 0 or 1 under the North American plan.
  if (/^[01]/.test(d) || /^[01]/.test(d.slice(3))) return null;
  return "+1" + d;
}

/*
 * The company lines this CRM may use, as listed on the live CRM's phone page.
 * Any other number on the Telnyx account (for example the Facebook ads line)
 * is left alone. TELNYX_ALLOWED_NUMBERS (comma-separated, E.164) replaces
 * the list without a code change.
 *
 * texting: false keeps a line call-only here even if Telnyx has messaging on
 * it. The toll-free line has no approved texting campaign yet, so carriers
 * would block its texts.
 */
const COMPANY_LINES = {
  "+14808855102": { label: "Brian Greenberg" },
  "+14808855702": { label: "Madi Schantz" },
  "+14808855700": { label: "Branson Cobb" },
  "+18558757200": { label: "Toll-Free", texting: false },
  "+14808639689": { label: "Line test" },
};
function allowedLines() {
  const fromEnv = getEnv("TELNYX_ALLOWED_NUMBERS");
  if (!fromEnv) return COMPANY_LINES;
  const out = {};
  for (const n of fromEnv.split(",").map((x) => toE164(x)).filter(Boolean)) out[n] = COMPANY_LINES[n] || { label: "" };
  return out;
}

let linesCache = { at: 0, key: "", lines: [] };

/** The company's active numbers, with what each can do. Cached for 2 minutes. */
export async function listLines(key) {
  if (linesCache.key === key && Date.now() - linesCache.at < 120000) return linesCache.lines;
  const out = [];
  for (let page = 1; page <= 5; page++) {
    const j = await telnyx(key, "/phone_numbers", { query: { "page[size]": 100, "page[number]": page, "filter[status]": "active" } });
    const allowed = allowedLines();
    for (const n of j.data || []) {
      const rule = allowed[n.phone_number];
      if (!rule) continue;
      out.push({
        number: n.phone_number,
        label: rule.label || "",
        sms: Boolean(n.messaging_profile_id) && rule.texting !== false,
        voice: Boolean(n.connection_id),
      });
    }
    const total = j.meta?.total_pages ?? 1;
    if (page >= total) break;
  }
  linesCache = { at: Date.now(), key, lines: out };
  return out;
}

export function wrap(handler) {
  return async (req, context) => {
    try {
      return await handler(req, context);
    } catch (err) {
      if (err instanceof PhoneError) return json({ ok: false, error: err.message, code: err.code }, err.status);
      console.error("[phone] unexpected error", err);
      return json({ ok: false, error: "Something went wrong on the phone service.", code: "unexpected" }, 500);
    }
  };
}
