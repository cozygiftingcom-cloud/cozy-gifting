import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout/coming-soon";
import { occasions, recipients } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Gift Finder",
  description: "Tell us who it's for and the occasion, and we'll help you find the right gift.",
};

export default function GiftFinderPage() {
  return (
    <ComingSoonPage
      eyebrow="Gift Finder"
      title="Find the perfect gift"
      intro="Tell us who it's for, the occasion and your budget, and we'll suggest gifts from our boutique."
      status="Our Gift Finder opens with our catalogue. Until then, you can browse by occasion or by recipient."
      links={{ heading: "Browse by occasion or recipient", items: [...occasions, ...recipients] }}
    />
  );
}
