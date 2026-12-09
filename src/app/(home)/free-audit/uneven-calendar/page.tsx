import { FreeAuditLander, LANDERS, landerMeta } from "@/components/v7/free-audit-lander";

// Lander for the uneven calendar ad.
export const metadata = landerMeta(LANDERS.unevenCalendar);

export default function Page() {
  return <FreeAuditLander variant={LANDERS.unevenCalendar} />;
}
