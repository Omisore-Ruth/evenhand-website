import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallButton, RequestButton } from "@/components/Actions";
import { Copy } from "@/components/Copy";
import { JsonLd } from "@/components/JsonLd";
import { AreaMap } from "@/components/map/AreaMap";
import { NextStep } from "@/components/NextStep";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/config/site";
import { getLocation, locations, places } from "@/data/locations";
import { services } from "@/data/services";
import { pageMeta, serviceSchema } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => locations.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/areas/[slug]">): Promise<Metadata> {
  const place = getLocation((await params).slug);
  return place ? pageMeta(`Home care in ${place.name}`, place.metaDescription, `/areas/${place.slug}`) : {};
}

export default async function AreaPage({ params }: PageProps<"/areas/[slug]">) {
  const place = getLocation((await params).slug);
  if (!place) notFound();
  const path = `/areas/${place.slug}`;

  return (
    <>
      <JsonLd data={serviceSchema({ name: `Home care in ${place.name}`, summary: place.metaDescription, path, area: `${place.name}, Maryland` })} />
      <PageIntro title={`Home care in ${place.name}`} crumbs={[{ name: "Areas we serve", href: "/areas" }, { name: place.name, href: path }]} scene="town">
        <div className="prose-stack">{place.intro.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="mt-7 flex flex-wrap gap-3"><RequestButton /><CallButton /></div>
        <p className="mt-6 empty:hidden"><Copy>{place.confirm}</Copy></p>
      </PageIntro>
      <section className="bg-mist py-section">
        <div className="wrap grid gap-x-20 gap-y-6 lg:grid-cols-2">
          <h2 className="max-w-[14ch]">What we plan for in {place.name} homes</h2>
          <p className="read text-lg">{place.homes}</p>
        </div>
      </section>
      <div className="wrap grid gap-x-20 gap-y-14 py-section lg:grid-cols-2">
        <section>
          <h2 className="text-[2rem]">Coming home from the hospital</h2>
          <ul className="mt-5 space-y-4">
            {place.hospitals.map((h) => <li key={h.name}><strong className="block text-plum">{h.name}</strong>{h.note}</li>)}
          </ul>
          <p className="read mt-5">You can ask for the agency you want, whichever one you leave from.</p>
        </section>
        <section>
          <h2 className="text-[2rem]">Good to know nearby</h2>
          <p className="read mt-5"><strong className="block text-plum">{place.seniorCenter.name}</strong>{place.seniorCenter.address}</p>
          <p className="read mt-3">{place.seniorCenter.note}</p>
        </section>
      </div>
      <section className="bg-mist py-section">
        <div className="wrap">
          <h2 className="mb-8">Around {place.name}</h2>
          <AreaMap places={places} focus={place.slug} phone={site.phone} />
        </div>
      </section>
      <section>
        <div className="wrap py-section">
          <h2 className="text-[2rem]">What we can help with</h2>
          <ul className="mt-5 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-link inline-flex min-h-12 items-center">{s.name}</Link></li>)}
          </ul>
        </div>
      </section>
      <NextStep title={`Need help in ${place.name}?`} />
    </>
  );
}
