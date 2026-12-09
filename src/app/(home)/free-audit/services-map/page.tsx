import { FreeAuditLander, LANDERS, landerMeta } from "@/components/v7/free-audit-lander";

// Lander with the services diagram under the calendar.
export const metadata = landerMeta(LANDERS.servicesMap);

export default function Page() {
  return <FreeAuditLander variant={LANDERS.servicesMap} />;
}
