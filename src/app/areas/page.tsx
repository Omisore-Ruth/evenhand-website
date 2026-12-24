import type { Metadata } from "next";
import Link from "next/link";
import { AreaMap } from "@/components/map/AreaMap";
import { NextStep } from "@/components/NextStep";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/config/site";
import { locations, places } from "@/data/locations";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Areas we serve", `Home care in Towson, Catonsville, Cockeysville, Timonium and Dundalk, and nearby parts of ${site.region}, Maryland.`, "/areas");

export default function Areas() {
  return (
    <>
      <PageIntro title={`Where we work in ${site.region}`} crumbs={[{ name: "Areas we serve", href: "/areas" }]} scene="town">
        <p>Being nearby matters. It means a caregiver can get to you in the snow, and a nurse can come back the same week.</p>
      </PageIntro>
      <section className="bg-mist py-12 md:py-16">
        <div className="wrap">
          <AreaMap places={places} phone={site.phone} />
          <p className="mt-4 text-base">Circles show roughly where we go, not exact boundaries.</p>
        </div>
      </section>
      <section className="wrap py-section">
        <h2>What’s different in each town</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {locations.map((l, i) => (
            <li key={l.slug} className={`flex flex-col items-start rounded-[30px] p-7 sm:p-9 ${["bg-rose", "bg-mist", "bg-marigold", "bg-mint"][i % 4]}`}>
              <h3 className="text-[2rem]">{l.name}</h3>
              <p className="mt-3 mb-5">{l.intro[0]}</p>
              <Link href={`/areas/${l.slug}`} className="text-link mt-auto inline-flex min-h-11 items-center">Home care in {l.name}</Link>
            </li>
          ))}
        </ul>
      </section>
      <NextStep title="Don’t see your town?" text="Call with the ZIP code. We’ll tell you plainly if we can get there." />
    </>
  );
}
