import type { Metadata } from "next";
import { Copy } from "@/components/Copy";
import { NextStep } from "@/components/NextStep";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { careSteps } from "@/data/steps";
import { needs } from "@/lib/needs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("How care starts", "What happens from the first call to the first visit: the call, the home assessment, the care plan, and meeting your caregiver.", "/how-care-starts");

export default function HowCareStarts() {
  return (
    <>
      <PageIntro title="From the first call to the first visit" crumbs={[{ name: "How care starts", href: "/how-care-starts" }]}>
        <p>Here’s what happens, who you’ll meet, and what to have ready at each step.</p>
        <p className="mt-4"><Copy>{needs("confirm these four steps, who does the assessment, and the usual time from first call to first visit", "It usually takes about a week from the first call to the first visit.")}</Copy></p>
      </PageIntro>
      <ol>
        {careSteps.map((s, i) => (
          <li key={s.title} className={i % 2 === 0 ? "bg-mist" : ""}>
            <div className="wrap grid gap-x-12 gap-y-4 py-12 md:grid-cols-[6rem_1.6fr_1fr] md:py-16">
              <span aria-hidden="true" className="font-heading text-7xl leading-[0.8] font-extrabold text-plum">{i + 1}</span>
              <div><h2 className="text-[2rem]">{s.title}</h2><p className="read mt-4">{s.detail}</p></div>
              <div><h3 className="text-xl">Have ready</h3><p className="mt-2">{s.have}</p></div>
            </div>
          </li>
        ))}
      </ol>
      <Photo id="assessment" sizes="100vw" className="aspect-[4/3] md:aspect-[5/2]" />
      <NextStep title="Step one is a phone call" text="You don’t need paperwork, a diagnosis or a decision. Just tell us what’s been happening." />
    </>
  );
}
