import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { AccountLinks } from "@/features/account/account-links";

export const metadata: Metadata = { title: "Your account", robots: { index: false } };

export default function AccountPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader title="Your account" intro="See your orders, track deliveries and manage your addresses." />
      <Container className="py-12">
        <Suspense fallback={null}>
          <AccountLinks to="account" />
        </Suspense>
      </Container>
    </main>
  );
}
