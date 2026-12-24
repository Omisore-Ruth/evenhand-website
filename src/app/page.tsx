import type { Metadata } from "next";
import Link from "next/link";
import { CallButton, RequestButton } from "@/components/Actions";
import { Copy } from "@/components/Copy";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { NextStep } from "@/components/NextStep";
import { Photo } from "@/components/Photo";
import { WhoNeedsCare } from "@/components/WhoNeedsCare";
import { site } from "@/config/site";
import { homeFaqs } from "@/data/faqs";
import { locations } from "@/data/locations";
import { payers } from "@/data/payers";
import { services } from "@/data/services";
import { careSteps } from "@/data/steps";
import { needs } from "@/lib/needs";
import { businessSchema, pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta(
    `Home care and nursing in ${site.region}, MD | ${site.name}`,
    `Nurses, therapists and caregivers for older adults at home in ${site.region}, Maryland. Call or request a consultation.`,
    "/",
  ),
  title: { absolute: `Home care and nursing in ${site.region}, MD | ${site.name}` },
};

export default function Home() {
  return (
    <>
      <JsonLd data={businessSchema()} />

      {/* On large screens the photo stands at the edge of the plum "table". */}
      <div className="relative">
        <section className="wrap">
          <div className="pt-8 pb-10 lg:w-[56%] lg:pt-16 lg:pb-20">
            <h1>Nursing, therapy and daily help at home in {site.region}</h1>
            <p className="read mt-6 text-xl">
              For parents, partners and anyone who wants to stay in their own home, and could use a hand to do it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <RequestButton />
              <CallButton />
            </div>
          </div>
        </section>
        <Photo id="hero" priority sizes="(min-width: 1024px) 38vw, 100vw" className="aspect-[4/3] lg:absolute lg:top-0 lg:right-0 lg:bottom-14 lg:aspect-auto lg:w-[37%] lg:rounded-l-lg" />
        <section className="on-plum bg-plum text-white">
          <div className="wrap">
            <div className="py-12 lg:w-[56%] lg:py-16">
              <h2 id="who" className="text-white">Who needs care?</h2>
              <div className="mt-7"><WhoNeedsCare /></div>
            </div>
          </div>
        </section>
      </div>

      <section className="wrap grid gap-12 py-section lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div>
          <h2>What’s going on at home?</h2>
          <ul className="mt-8 border-t border-line">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <Link href={`/services/${s.slug}`} className="group block py-5">
                  <span className="block font-heading text-[1.6rem] leading-tight font-bold tracking-[-0.02em] text-plum decoration-marigold decoration-4 underline-offset-[6px] group-hover:underline md:text-[1.9rem]">{s.situation}</span>
                  <span className="mt-1.5 block">{s.name}: {s.summary.charAt(0).toLowerCase() + s.summary.slice(1)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Photo id="situations" sizes="(min-width: 1024px) 36vw, 100vw" className="aspect-[4/3] rounded-lg lg:aspect-auto lg:min-h-full" />
      </section>

      <section className="bg-mist py-section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="max-w-[12ch]">How care starts</h2>
            <p className="read mt-5">Four steps, and you can stop after any of them.</p>
            <p className="mt-4"><Link className="text-link inline-flex min-h-11 items-center" href="/how-care-starts">What happens at each step</Link></p>
          </div>
          <ol className="space-y-9">
            {careSteps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3.25rem_1fr] gap-3">
                <span aria-hidden="true" className="font-heading text-5xl leading-none font-extrabold text-plum">{i + 1}</span>
                <div><h3>{step.title}</h3><p className="read mt-2">{step.short}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <Photo id="screening" sizes="100vw" className="aspect-[4/3] md:aspect-[5/2]" />
        <div className="wrap py-section">
          <h2 className="max-w-[20ch]">Who comes through your door</h2>
          <div className="mt-8 grid gap-x-16 gap-y-10 md:grid-cols-2">
            <div className="read prose-stack">
              <h3>Before we hire someone</h3>
              <p>We meet them, call the people they’ve worked for, and run a criminal background check. For nurses and therapists we also check the license with the state.</p>
              <p className="empty:hidden"><Copy>{needs("confirm these checks, and add any others such as driving record or TB test", "")}</Copy></p>
            </div>
            <div className="read prose-stack">
              <h3>Before we send them to you</h3>
              <p>We ask about more than tasks. Do you have a dog? Is Dad a talker? Does Mom like the radio on? Then we suggest someone, and you meet before the first visit.</p>
              <p>If it isn’t right, tell us and we’ll look again.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap py-section">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2>How do people pay for it?</h2>
            <Link className="text-link inline-flex min-h-11 items-center" href="/paying-for-care">More about paying for care</Link>
          </div>
          <dl className="mt-8 border-t border-line">
            {payers.map((p) => (
              <div key={p.id} className="grid gap-x-10 gap-y-1 border-b border-line py-5 md:grid-cols-[1fr_2fr]">
                <dt className="text-xl font-bold text-plum">{p.name}</dt>
                <dd className="read">{p.short}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-plum bg-plum py-section text-white">
        <div className="wrap">
          <h2 className="text-white">Where we work</h2>
          <ul className="mt-6 flex flex-col gap-y-1 md:flex-row md:flex-wrap md:gap-x-12">
            {locations.map((l) => (
              <li key={l.slug}>
                <Link href={`/areas/${l.slug}`} className="inline-flex min-h-14 items-center font-heading text-[1.75rem] leading-tight font-bold tracking-[-0.02em] underline decoration-marigold decoration-2 underline-offset-8 hover:decoration-4 md:text-[2.25rem]">{l.name}</Link>
              </li>
            ))}
          </ul>
          <p className="read mt-6">Somewhere else in {site.region}? Ask. We’ll tell you plainly if we can’t get there.</p>
        </div>
      </section>

      <section className="wrap grid gap-10 py-section lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <h2 className="max-w-[12ch]">Questions families often ask</h2>
        <FaqList faqs={homeFaqs} />
      </section>

      <NextStep title="Not sure what to ask for? Call anyway." text="“I don’t know where to begin” is a fine way to start. We’ll take it from there." />
    </>
  );
}
