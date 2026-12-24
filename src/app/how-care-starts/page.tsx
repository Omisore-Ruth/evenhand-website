import type { Metadata } from "next";
import { Scene } from "@/components/art/Scene";
import { Copy } from "@/components/Copy";
import { NextStep } from "@/components/NextStep";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { careSteps } from "@/data/steps";
import { needs } from "@/lib/needs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("How care starts", "What happens from the first call to the first visit: the call, the home assessment, the care plan, and meeting your caregiver.", "/how-care-starts");

const stepScenes = ["call", "nursing", "plan", "careers"] as const;

export default function HowCareStarts() {
  return (
    <>
      <PageIntro title="From the first call to the first visit" crumbs={[{ name: "How care starts", href: "/how-care-starts" }]} scene="services">
        <p>Here’s what happens, who you’ll meet, and what to have ready at each step.</p>
        <p className="mt-4"><Copy>{needs("confirm these four steps, who does the assessment, and the usual time from first call to first visit", "It usually takes about a week from the first call to the first visit.")}</Copy></p>
      </PageIntro>
      <ol className="overflow-clip">
        {careSteps.map((s, i) => (
          <li key={s.title} className={["bg-mist", "bg-white", "bg-mint", "bg-rose"][i % 4]}>
            <div className="wrap grid items-center gap-x-16 gap-y-8 py-14 md:py-20 lg:grid-cols-2">
              <Scene id={stepScenes[i]} className={`mx-auto h-auto max-h-[23rem] w-auto max-w-full ${i % 2 ? "lg:order-2" : ""}`} />
              <div>
                <p className="font-heading text-xl font-bold text-brick">Step {i + 1} of {careSteps.length}</p>
                <h2 className="mt-1">{s.title}</h2>
                <p className="read mt-5 text-lg">{s.detail}</p>
                <div className="mt-6 rounded-[22px] border-3 border-dashed border-plum/50 p-5"><h3 className="text-xl">Have ready</h3><p className="mt-1.5">{s.have}</p></div>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <Photo id="assessment" sizes="100vw" className="aspect-[4/3] md:aspect-[5/2]" />
      <NextStep title="Step one is a phone call" text="You don’t need paperwork, a diagnosis or a decision. Just tell us what’s been happening." />
    </>
  );
}
