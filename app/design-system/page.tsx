import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Badge, Button, Card, TextField } from "@/components/ui";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const swatches = [
  { name: "Cool White", token: "--cg-cool-white", hex: "#F5F7FA" },
  { name: "Graphite Navy", token: "--cg-graphite-navy", hex: "#101C2D" },
  { name: "Electric Blue", token: "--cg-electric-blue", hex: "#246BCE" },
  { name: "Silver", token: "--cg-silver", hex: "#AAB5C4" },
  { name: "Champagne Gold", token: "--cg-champagne-gold", hex: "#C9A66B" },
  { name: "Warm Ivory", token: "--cg-warm-ivory", hex: "#F4EFE5" },
];

/** Internal reference page for reviewing tokens and components. Not indexed. */
export default function DesignSystemPage() {
  return (
    <main id="main" className="py-16">
      <Container className="flex flex-col gap-16">
        <header className="flex flex-col gap-3">
          <Badge tone="accent" className="self-start">
            Internal
          </Badge>
          <h1 className="font-display text-navy text-4xl">Design system</h1>
          <p className="text-fg-muted max-w-2xl">
            Foundation tokens and shared components. Typography is provisional until the Phase 2 design
            approval.
          </p>
        </header>

        <section aria-labelledby="colours" className="flex flex-col gap-6">
          <h2 id="colours" className="font-display text-2xl">
            Colours
          </h2>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {swatches.map((s) => (
              <li key={s.token} className="flex flex-col gap-2">
                <span
                  className="border-border h-20 rounded-md border"
                  style={{ background: `var(${s.token})` }}
                  aria-hidden="true"
                />
                <span className="text-sm font-medium">{s.name}</span>
                <code className="text-fg-muted text-xs">{s.hex}</code>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="type" className="flex flex-col gap-4">
          <h2 id="type" className="font-display text-2xl">
            Typography
          </h2>
          <p className="font-display text-navy text-5xl">
            Make Someone&apos;s World a Little More Wonderful.
          </p>
          <p className="max-w-2xl text-lg">
            Body text is set in a clean sans-serif for comfortable reading on every screen size.
          </p>
        </section>

        <section aria-labelledby="buttons" className="flex flex-col gap-4">
          <h2 id="buttons" className="font-display text-2xl">
            Buttons
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <Button>Primary</Button>
            <Button variant="luxe">Luxe</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
          </div>
        </section>

        <section aria-labelledby="cards" className="flex flex-col gap-4">
          <h2 id="cards" className="font-display text-2xl">
            Cards
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>Elevated card</Card>
            <Card tone="warm">Warm ivory card</Card>
            <Card tone="inverse">Inverse navy card</Card>
          </div>
        </section>

        <section aria-labelledby="forms" className="flex max-w-md flex-col gap-4">
          <h2 id="forms" className="font-display text-2xl">
            Forms
          </h2>
          <TextField label="Email address" type="email" hint="We'll only use this to reply to you." />
          <TextField label="Company name" error="Please enter your company name." />
        </section>
      </Container>
    </main>
  );
}
