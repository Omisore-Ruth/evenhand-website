import type { Metadata } from "next";
import { Copy } from "@/components/Copy";
import { NextStep } from "@/components/NextStep";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { payers } from "@/data/payers";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Paying for care", "What Medicare, Medicaid, insurance and VA benefits do and don’t pay for when someone needs care at home in Maryland.", "/paying-for-care");

export default function PayingForCare() {
  return (
    <>
      <PageIntro title="What pays for care at home, and what doesn’t" crumbs={[{ name: "Paying for care", href: "/paying-for-care" }]} scene="pay">
        <p>Many families expect Medicare to pay for daily help, and find out late that it doesn’t. Here are the basics, so you can plan.</p>
      </PageIntro>
      <nav aria-label="On this page" className="wrap py-6">
        <ul className="flex flex-wrap gap-x-8">
          {payers.map((p) => <li key={p.id}><a href={`#${p.id}`} className="text-link inline-flex min-h-11 items-center">{p.name}</a></li>)}
        </ul>
      </nav>
      {payers.map((p) => (
        <section key={p.id} id={p.id} className="border-t border-line">
          <div className="wrap grid gap-x-16 gap-y-6 py-14 lg:grid-cols-[1fr_1.8fr]">
            <div>
              <h2 className="text-[2rem] md:text-[2.4rem]">{p.name}</h2>
              <p className="mt-4"><Copy>{p.accepted}</Copy></p>
            </div>
            <dl className="read space-y-6">
              <div><dt className="text-xl font-bold text-plum">What it can pay for</dt><dd className="mt-1">{p.covers}</dd></div>
              <div><dt className="text-xl font-bold text-plum">What to watch for</dt><dd className="mt-1">{p.limits}</dd></div>
              <div><dt className="text-xl font-bold text-plum">What to do next</dt><dd className="mt-1">{p.next}</dd></div>
              {p.link && <div><dt className="sr-only">Official source</dt><dd><a href={p.link.href} className="text-link inline-flex min-h-11 items-center">{p.link.label}</a></dd></div>}
            </dl>
          </div>
        </section>
      ))}
      <Photo id="payment" sizes="100vw" className="aspect-[4/3] md:aspect-[5/2]" />
      <p className="wrap py-10"><span className="read block">Rules change and every case is different. Check with the program itself before you make a decision.</span></p>
      <NextStep title="Ask us what applies to you" text="Tell us which cards are in the wallet. We’ll help you work out what to ask, and who to ask." />
    </>
  );
}
