import { FreeAuditLander, LANDERS, landerMeta } from "@/components/v7/free-audit-lander";

// Lander with the overview video in the banner, above the calendar.
export const metadata = landerMeta(LANDERS.videoFirst);

export default function Page() {
  return <FreeAuditLander variant={LANDERS.videoFirst} />;
}
