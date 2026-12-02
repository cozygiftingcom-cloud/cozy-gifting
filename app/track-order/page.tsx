import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { AccountLinks } from "@/features/account/account-links";

export const metadata: Metadata = { title: "Track an order" };

export default function TrackOrderPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader
        eyebrow="Help"
        title="Track an order"
        intro="Sign in with the email you used at checkout to see each order and its delivery tracking."
      />
      <Container className="py-12">
        <Suspense fallback={null}>
          <AccountLinks to="orders" />
        </Suspense>
      </Container>
    </main>
  );
}
