import { FreeAuditLander, LANDERS, landerMeta } from "@/components/v7/free-audit-lander";

// Where the "Get a free audit" buttons on the website go: the free audit page with the full contact step.
export const metadata = landerMeta(LANDERS.website);

export default function Page() {
  return <FreeAuditLander variant={LANDERS.website} />;
}
