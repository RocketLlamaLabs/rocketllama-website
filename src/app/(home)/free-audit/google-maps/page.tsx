import { FreeAuditLander, LANDERS, landerMeta } from "@/components/v7/free-audit-lander";

// Lander for the Google Maps top 3 ad.
export const metadata = landerMeta(LANDERS.googleMaps);

export default function Page() {
  return <FreeAuditLander variant={LANDERS.googleMaps} />;
}
