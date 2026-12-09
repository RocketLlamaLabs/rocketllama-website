import { FreeAuditLander, LANDERS, landerMeta } from "@/components/v7/free-audit-lander";

// Lander for the missed calls ad.
export const metadata = landerMeta(LANDERS.missedCalls);

export default function Page() {
  return <FreeAuditLander variant={LANDERS.missedCalls} />;
}
