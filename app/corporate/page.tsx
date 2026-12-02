import type { Metadata } from "next";
import Link from "next/link";
import { ComingSoonPage } from "@/components/layout/coming-soon";
import { buttonStyles } from "@/components/ui";

export const metadata: Metadata = {
  title: "Corporate gifting",
  description: "Gifts for clients, teams and events, with quotes for larger orders.",
};

export default function CorporatePage() {
  return (
    <ComingSoonPage
      eyebrow="Corporate gifting"
      title="Thoughtful gifting for your business"
      intro="Celebrate milestones, welcome new starters and thank your clients with gifts that reflect your brand."
      status="Quote requests and bulk ordering open at launch."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {[
          ["Clients", "Say thank you to the people who make your business possible."],
          ["Teams", "Welcome gifts, work anniversaries and celebrations."],
          ["Events", "Gifts for conferences, launches and seasonal gatherings."],
        ].map(([title, text]) => (
          <div key={title} className="border-border bg-bg-elevated flex flex-col gap-2 rounded-lg border p-6">
            <h2 className="font-display text-navy text-2xl">{title}</h2>
            <p className="text-fg-muted">{text}</p>
          </div>
        ))}
      </div>
      <Link href="/collections/corporate-gifts" className={`${buttonStyles()} self-start`}>
        See corporate gifts
      </Link>
    </ComingSoonPage>
  );
}
