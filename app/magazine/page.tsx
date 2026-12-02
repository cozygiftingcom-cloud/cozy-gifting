import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout/coming-soon";
import { occasions } from "@/lib/navigation";

export const metadata: Metadata = { title: "Gift Magazine" };

export default function MagazinePage() {
  return (
    <ComingSoonPage
      eyebrow="Gift Magazine"
      title="Gift guides, inspiration and seasonal stories"
      status="Our first gift guides are being written."
      links={{ heading: "Shop by occasion", items: occasions }}
    />
  );
}
