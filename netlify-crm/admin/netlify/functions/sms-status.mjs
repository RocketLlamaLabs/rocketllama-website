// GET /api/phone/sms-status?id=...: delivery status of a text this CRM sent.
import { guard, json, telnyx, wrap, PhoneError } from "../lib/phone.mjs";

export default wrap(async (req, context) => {
  const { key } = guard(req, context, { method: "GET" });
  const id = new URL(req.url).searchParams.get("id") || "";
  if (!/^[0-9a-f-]{20,64}$/i.test(id)) throw new PhoneError(400, "Unknown message.", "bad_id");
  const res = await telnyx(key, `/messages/${id}`);
  const m = res.data || {};
  const to = m.to?.[0] || {};
  return json({
    ok: true,
    id: m.id,
    status: to.status || "unknown",
    error: m.errors?.[0]?.title || null,
  });
});

export const config = { path: "/api/phone/sms-status" };
