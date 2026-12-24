import type { Metadata } from "next";
import Image from "next/image";
import { StoryStrip } from "@/components/about/StoryStrip";
import { TeamCards } from "@/components/about/TeamCards";
import { Copy } from "@/components/Copy";
import { NextStep } from "@/components/NextStep";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { site } from "@/config/site";
import { team } from "@/data/team";
import { demo, needs } from "@/lib/needs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("About us and our team", `Who runs ${site.name}, who you’ll speak to when you call, and what to ask any home care agency before you choose.`, "/about");

const questions = [
  { q: "Are you licensed in Maryland?", a: site.licenses?.join(", ") ?? needs("license type and number") },
  { q: "Are caregivers your employees?", a: needs("employees or contractors, and are they insured?", "Yes. They’re on our payroll, and they’re insured while they work.") },
  { q: "Who do I call at night?", a: needs("after-hours contact", "The same number. Our office hours are 8 to 6 on weekdays. At any other time, current clients reach an on-call nurse.") },
  { q: "Who checks on the caregiver’s work?", a: needs("who supervises, and how often", "A nurse visits every 60 days, and any time you ask.") },
];

export default function About() {
  return (
    <>
      <PageIntro title="The people behind the phone number" crumbs={[{ name: "About", href: "/about" }]} scene={demo ? "team" : "services"}>
        <p>We’re a home care agency for {site.region}. You should know who we are before you let us in.</p>
      </PageIntro>
      <section className="overflow-clip bg-mist py-section">
        <div className="wrap">
          <h2>Why the agency started</h2>
          {demo && <div className="mt-10"><StoryStrip /></div>}
          <div className={demo ? "mt-10 max-w-[44rem]" : "read prose-stack mt-6"}>
            {!demo && <p><Copy>{needs("who started the agency, when and why, in two or three sentences")}</Copy></p>}
            <p className="text-xl"><Copy>{needs("two or three specific facts that make the agency different", "You meet your caregiver before the first visit. The price is in writing before anything starts. And when you call, a person picks up.")}</Copy></p>
          </div>
        </div>
      </section>
      <Photo id="about" sizes="100vw" className="aspect-[4/3] md:aspect-[5/2]" />
      <section className="wrap py-section">
        <h2 className="mb-20 md:mb-24">Who you’ll deal with</h2>
        <TeamCards team={team} />
      </section>
      <section className="bg-mint py-section">
        <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.5fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2>Four things to ask any agency</h2>
            <p className="read mt-5">Including this one. Here’s how we’d answer.</p>
            {demo && <Image src="/art/marisol-hi.webp" alt="" width={640} height={680} sizes="22rem" className="mt-6 hidden h-auto w-72 lg:block" />}
          </div>
          <dl className="space-y-8">
            {questions.map((x) => (
              <div key={x.q} className="flex flex-col gap-3">
                <dt className="ask max-w-[88%] self-start rounded-[26px] rounded-bl-md bg-white px-6 py-4 text-xl leading-snug font-bold text-plum">{x.q}</dt>
                <dd className="max-w-[88%] self-end rounded-[26px] rounded-br-md bg-plum px-6 py-4 text-lg text-white"><Copy>{x.a}</Copy></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <NextStep />
    </>
  );
}
