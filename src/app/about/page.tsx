import type { Metadata } from "next";
import { Copy } from "@/components/Copy";
import { NextStep } from "@/components/NextStep";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { site } from "@/config/site";
import { team } from "@/data/team";
import { needs } from "@/lib/needs";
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
      <PageIntro title="The people behind the phone number" crumbs={[{ name: "About", href: "/about" }]}>
        <p>We’re a home care agency for {site.region}. You should know who we are before you let us in.</p>
      </PageIntro>
      <Photo id="about" priority sizes="100vw" className="aspect-[4/3] md:aspect-[5/2]" />
      <section className="wrap grid gap-x-20 gap-y-8 py-section lg:grid-cols-2">
        <h2 className="max-w-[14ch]">Why the agency started</h2>
        <div className="read prose-stack">
          <p><Copy>{needs("who started the agency, when and why, in two or three sentences", "Renee Walker was a hospital discharge nurse. She kept seeing people go home to a house nobody had planned for, and come back a week later. In 2014 she started Evenhand to fix that part.")}</Copy></p>
          <p><Copy>{needs("two or three specific facts that make the agency different", "You meet your caregiver before the first visit. The price is in writing before anything starts. And when you call, a person picks up.")}</Copy></p>
        </div>
      </section>
      <section className="bg-mist py-section">
        <div className="wrap">
          <h2>Who you’ll deal with</h2>
          <ul className="mt-8 border-t border-line">
            {team.map((t) => (
              <li key={t.role} className="grid gap-x-12 gap-y-2 border-b border-line py-7 md:grid-cols-[1fr_1.3fr_1.3fr]">
                <h3>{t.role}</h3>
                <p>{t.does}</p>
                <div className="space-y-1"><p className="font-bold"><Copy>{t.name}</Copy></p><p><Copy>{t.bio}</Copy></p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap grid gap-x-20 gap-y-8 py-section lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2>Four things to ask any agency</h2>
          <p className="read mt-5">Including this one. Here are our answers.</p>
        </div>
        <dl className="space-y-7">
          {questions.map((x) => <div key={x.q}><dt className="text-xl font-bold text-plum">{x.q}</dt><dd className="mt-1"><Copy>{x.a}</Copy></dd></div>)}
        </dl>
      </section>
      <NextStep />
    </>
  );
}
