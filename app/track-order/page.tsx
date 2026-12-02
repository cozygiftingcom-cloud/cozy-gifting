import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout/coming-soon";

export const metadata: Metadata = { title: "Track an order" };

export default function TrackOrderPage() {
  return (
    <ComingSoonPage
      eyebrow="Help"
      title="Track an order"
      status="Order tracking opens when ordering does. Each order confirmation will include a tracking link."
    />
  );
}
