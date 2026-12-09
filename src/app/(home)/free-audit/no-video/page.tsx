import { FreeAuditLander, LANDERS, landerMeta } from "@/components/v7/free-audit-lander";

// The main lander without the overview video, to test against it.
export const metadata = landerMeta(LANDERS.noVideo);

export default function Page() {
  return <FreeAuditLander variant={LANDERS.noVideo} />;
}
