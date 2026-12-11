// POST /api/phone/sms  { from, to, text }: send one text from an account number.
import { guard, json, listLines, telnyx, toE164, wrap, PhoneError } from "../lib/phone.mjs";

export default wrap(async (req, context) => {
  const { key, user } = guard(req, context, { method: "POST" });
  let body;
  try { body = await req.json(); } catch { throw new PhoneError(400, "Send JSON.", "bad_json"); }

  const to = toE164(body?.to);
  if (!to) throw new PhoneError(400, "That isn't a valid US or Canada mobile number.", "bad_to");
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!text) throw new PhoneError(400, "Write a message first.", "empty");
  if (text.length > 1600) throw new PhoneError(400, "Texts are limited to 1,600 characters.", "too_long");

  const lines = await listLines(key);
  const from = lines.find((l) => l.number === body?.from && l.sms);
  if (!from) throw new PhoneError(400, "Pick one of your texting numbers to send from.", "bad_from");
  if (lines.some((l) => l.number === to)) throw new PhoneError(400, "That's one of your own numbers.", "self");

  const res = await telnyx(key, "/messages", { method: "POST", body: { from: from.number, to, text } });
  const m = res.data || {};
  console.log(`[phone] text sent by ${user.email || user.id} from ${from.number} id=${m.id}`);
  return json({
    ok: true,
    id: m.id,
    status: m.to?.[0]?.status || "queued",
    parts: m.parts ?? null,
    from: from.number,
    to,
  });
});

export const config = { path: "/api/phone/sms" };
