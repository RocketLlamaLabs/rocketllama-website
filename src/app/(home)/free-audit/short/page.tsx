import { FreeAuditLander, LANDERS, landerMeta } from "@/components/v7/free-audit-lander";

// The shortest lander: headline, calendar and Call.
export const metadata = landerMeta(LANDERS.short);

export default function Page() {
  return <FreeAuditLander variant={LANDERS.short} />;
}
