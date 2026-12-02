import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout/coming-soon";

export const metadata: Metadata = { title: "Your account", robots: { index: false } };

export default function AccountPage() {
  return (
    <ComingSoonPage
      title="Your account"
      intro="Orders, addresses, wishlists and gift lists, all in one place."
      status="Customer accounts open when ordering does."
    />
  );
}
