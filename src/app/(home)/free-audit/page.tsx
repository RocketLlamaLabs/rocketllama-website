import { FreeAuditLander, LANDERS, landerMeta } from "@/components/v7/free-audit-lander";

// The page our ads send people to. Copy and layout live in the shared lander component.
export const metadata = landerMeta(LANDERS.main);

export default function Page() {
  return <FreeAuditLander variant={LANDERS.main} />;
}
