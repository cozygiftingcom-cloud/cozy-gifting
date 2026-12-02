import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout/coming-soon";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <ComingSoonPage
      eyebrow="Help"
      title="Frequently asked questions"
      status="Answers about delivery, payment and returns will appear here once our policies are final."
      links={{ heading: "Need help?", items: [{ label: "Contact & support", href: "/contact" }] }}
    />
  );
}
