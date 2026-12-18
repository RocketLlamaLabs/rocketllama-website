// GET /api/phone/status: is the phone connected, and which numbers can be used.
import { guard, json, listLines, wrap, PhoneError } from "../lib/phone.mjs";

export default wrap(async (req, context) => {
  let key, user;
  try {
    ({ key, user } = guard(req, context, { method: "GET" }));
  } catch (err) {
    if (err instanceof PhoneError && err.code === "not_configured") {
      return json({ ok: true, configured: false, lines: [], user: context.user?.email || null });
    }
    throw err;
  }
  const lines = await listLines(key);
  return json({ ok: true, configured: true, lines, user: user.email || null });
});

export const config = { path: "/api/phone/status" };
