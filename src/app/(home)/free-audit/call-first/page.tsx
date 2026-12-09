import { FreeAuditLander, LANDERS, landerMeta } from "@/components/v7/free-audit-lander";

// Lander whose banner offers Call and Pick a time side by side.
export const metadata = landerMeta(LANDERS.callFirst);

export default function Page() {
  return <FreeAuditLander variant={LANDERS.callFirst} />;
}
