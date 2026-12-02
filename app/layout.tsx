import type { Metadata, Viewport } from "next";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CartCount } from "@/features/cart/cart-view";
import { CountrySelector } from "@/features/locale/country-selector";
import { Suspense } from "react";
import { bodyFont, displayFont } from "@/lib/fonts";
import { brand } from "@/lib/brand";
import { jsonLd, organizationData, websiteData } from "@/lib/seo/structured-data";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: `${brand.name} | ${brand.tagline}`,
    template: `%s | ${brand.name}`,
  },
  description: "Cozy Gifting is a premium gifting boutique for the USA, UK, Australia and Canada.",
  openGraph: {
    siteName: brand.name,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#101c2d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}>
      <body className="bg-bg text-fg flex min-h-full flex-col">
        <a
          href="#main"
          className="focus:bg-bg-elevated sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:px-4 focus:py-2 focus:shadow-md"
        >
          Skip to content
        </a>
        <AnnouncementBar message="Opening soon · Gifts for the USA, UK, Australia and Canada" />
        <SiteHeader
          bagCount={
            <Suspense fallback={null}>
              <CartCount />
            </Suspense>
          }
          country={
            <Suspense fallback={null}>
              <CountrySelector className="flex" />
            </Suspense>
          }
        />
        {children}
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(organizationData(siteUrl())) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(websiteData(siteUrl())) }}
        />
      </body>
    </html>
  );
}
