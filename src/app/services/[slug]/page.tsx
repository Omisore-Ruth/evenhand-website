import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallButton, RequestButton } from "@/components/Actions";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { NextStep } from "@/components/NextStep";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { getService, services } from "@/data/services";
import { pageMeta, serviceSchema } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? pageMeta(service.name, service.metaDescription, `/services/${service.slug}`) : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const path = `/services/${service.slug}`;

  return (
    <>
      <JsonLd data={serviceSchema({ name: service.name, summary: service.summary, path })} />
      <PageIntro title={service.headline} crumbs={[{ name: "Services", href: "/services" }, { name: service.name, href: path }]} scene={service.image}>
        <p>{service.summary}</p>
        <div className="mt-7 flex flex-wrap gap-3"><RequestButton /><CallButton /></div>
      </PageIntro>
      <Photo id={service.image} priority sizes="100vw" className="aspect-[4/3] md:aspect-[5/2]" />

      <div className="wrap grid gap-x-20 gap-y-14 py-section lg:grid-cols-2">
        <section className="read prose-stack">
          <h2>What it is</h2>
          {service.what.map((p) => <p key={p}>{p}</p>)}
        </section>
        <section className="read">
          <h2>Who it helps</h2>
          <ul className="plain-list mt-5">{service.helps.map((h) => <li key={h}>{h}</li>)}</ul>
        </section>
      </div>

      <section className="bg-mist py-section">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div>
            <h2>What a visit looks like</h2>
            <p className="read mt-5">Every plan is different. A typical visit goes something like this.</p>
          </div>
          <ol className="border-l-4 border-marigold">
            {service.visit.map((v) => (
              <li key={v.title} className="pb-8 pl-7 last:pb-0"><h3>{v.title}</h3><p className="read mt-1.5">{v.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <div className="wrap grid gap-14 py-section lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <section className="read prose-stack">
          <h2>How it’s paid for</h2>
          {service.paid.map((p) => <p key={p}>{p}</p>)}
          <p><Link href="/paying-for-care" className="text-link inline-flex min-h-11 items-center">More about paying for care</Link></p>
        </section>
        <section>
          <h2 className="mb-7">Common questions</h2>
          <FaqList faqs={service.faqs} />
        </section>
      </div>
      <NextStep />
    </>
  );
}
