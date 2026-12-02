import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout/coming-soon";
import { brand } from "@/lib/brand";

export const metadata: Metadata = { title: "Contact & support" };

export default function ContactPage() {
  return (
    <ComingSoonPage
      eyebrow="Help"
      title="Contact & support"
      intro="Questions about a gift, an order or a corporate request? We're here to help."
      status={
        brand.supportEmail ? (
          <>
            Email us at{" "}
            <a className="text-navy underline" href={`mailto:${brand.supportEmail}`}>
              {brand.supportEmail}
            </a>
            . Our contact form opens before launch.
          </>
        ) : (
          "Our contact form and support details will be published here before we open."
        )
      }
      links={{
        heading: "Helpful pages",
        items: [
          { label: "FAQ", href: "/faq" },
          { label: "Track an order", href: "/track-order" },
          { label: "Returns & Refunds", href: "/policies/returns" },
        ],
      }}
    />
  );
}
