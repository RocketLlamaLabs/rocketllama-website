import { FreeAuditLander, LANDERS, landerMeta } from "@/components/v7/free-audit-lander";

// Lander with the three people behind the audit under the boxes.
export const metadata = landerMeta(LANDERS.team);

export default function Page() {
  return <FreeAuditLander variant={LANDERS.team} />;
}
