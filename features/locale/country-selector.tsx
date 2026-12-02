import { CountryForm } from "@/features/locale/country-form";
import { getCountry } from "@/features/locale/country";

/** Server part of the "Ship to" picker: reads the saved country. Render inside <Suspense>. */
export async function CountrySelector({ className }: { className?: string }) {
  return <CountryForm country={await getCountry()} className={className} />;
}
