import type { Metadata } from "next";
import Link from "next/link";
import { NextStep } from "@/components/NextStep";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/config/site";
import { locations } from "@/data/locations";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Areas we serve", `Home care in Towson, Catonsville, Cockeysville, Timonium and Dundalk, and nearby parts of ${site.region}, Maryland.`, "/areas");

export default function Areas() {
  return (
    <>
      <PageIntro title={`Where we work in ${site.region}`} crumbs={[{ name: "Areas we serve", href: "/areas" }]}>
        <p>Being nearby matters. It means a caregiver can get to you in the snow, and a nurse can come back the same week.</p>
      </PageIntro>
      <ul className="wrap pt-8 pb-section">
        {locations.map((l) => (
          <li key={l.slug} className="grid gap-x-12 gap-y-3 border-t border-line py-9 md:grid-cols-[1.2fr_1.5fr]">
            <div>
              <h2 className="text-[2rem] md:text-[2.4rem]"><Link href={`/areas/${l.slug}`} className="inline-flex min-h-11 items-center underline decoration-marigold-deep decoration-2 underline-offset-8 hover:decoration-4">{l.name}</Link></h2>
              <p className="mt-3">ZIP {l.zips.length > 1 ? "codes" : "code"} {l.zips.join(" and ")}</p>
            </div>
            <p className="read">{l.intro[0]}</p>
          </li>
        ))}
      </ul>
      <NextStep title="Don’t see your town?" text="Call with the ZIP code. We’ll tell you plainly if we can get there." />
    </>
  );
}
