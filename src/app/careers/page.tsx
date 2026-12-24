import type { Metadata } from "next";
import Link from "next/link";
import { ApplyButton, CallButton } from "@/components/Actions";
import { Copy } from "@/components/Copy";
import { PageIntro } from "@/components/PageIntro";
import { Photo } from "@/components/Photo";
import { site } from "@/config/site";
import { firstMonths, hiringSteps, jobs, jobTerms } from "@/data/jobs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Caregiver and nurse jobs", `Caregiver, nursing and therapy jobs in ${site.region}, Maryland. See the pay up front and apply from your phone.`, "/careers");

export default function Careers() {
  return (
    <>
      <PageIntro title="Work with one person at a time" crumbs={[{ name: "Careers", href: "/careers" }]} scene="careers">
        <p>In a hospital you may have a hallway of patients. Here you have one, and you get to know how they like their eggs.</p>
        <div className="mt-7 flex flex-wrap gap-3"><ApplyButton /><CallButton /></div>
        <p className="mt-4 text-lg">Seven quick questions. No resume needed.</p>
      </PageIntro>

      <section className="on-plum bg-plum py-section text-white">
        <div className="wrap">
          <h2 className="text-white">Open jobs</h2>
          <ul className="mt-8 border-t border-white/30">
            {jobs.map((j) => (
              <li key={j.slug} className="grid gap-x-12 gap-y-2 border-b border-white/30 py-7 md:grid-cols-[1.5fr_1fr]">
                <div>
                  <h3 className="text-white"><Link href={`/careers/${j.slug}`} className="inline-flex min-h-11 items-center underline decoration-marigold decoration-2 underline-offset-[6px] hover:decoration-4">{j.title}</Link></h3>
                  <p className="read mt-1">{j.summary}</p>
                </div>
                <div className="md:pt-2.5">
                  <p className="text-xl font-bold"><Copy>{j.pay}</Copy></p>
                  <p className="mt-1"><Copy>{j.hours}</Copy></p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="wrap grid gap-x-20 gap-y-14 py-section lg:grid-cols-2">
        <section className="read">
          <h2>What the job is like</h2>
          <ul className="plain-list mt-6">
            <li>You work alone in someone’s home, so you need good judgment.</li>
            <li>You travel between visits, and the weather doesn’t always help.</li>
            <li>Some days are funny. Some are sad. You’ll need to be ready for both.</li>
            <li>What you notice matters. Your notes go to the nurse and the family.</li>
          </ul>
        </section>
        <section>
          <h2>What you get</h2>
          <dl className="read mt-6 space-y-5">
            {jobTerms.map((t) => <div key={t.title}><dt className="text-xl font-bold text-plum">{t.title}</dt><dd className="mt-1"><Copy>{t.text}</Copy></dd></div>)}
          </dl>
        </section>
      </div>

      <Photo id="careers" sizes="100vw" className="aspect-[4/3] md:aspect-[5/2]" />

      <section className="bg-mist py-section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <h2 className="max-w-[12ch]">From applying to your first shift</h2>
          <ol className="space-y-8">
            {hiringSteps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3.25rem_1fr] gap-3">
                <span aria-hidden="true" className="font-heading text-5xl leading-none font-extrabold text-plum">{i + 1}</span>
                <div><h3>{s.title}</h3><p className="read mt-2"><Copy>{s.text}</Copy></p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-section">
        <h2 className="max-w-[20ch]">We don’t leave you on your own after that</h2>
        <dl className="mt-8 border-t border-line">
          {firstMonths.map((m) => (
            <div key={m.when} className="grid gap-x-10 gap-y-1 border-b border-line py-5 md:grid-cols-[1fr_2fr]">
              <dt className="text-xl font-bold text-plum">{m.when}</dt>
              <dd className="read"><Copy>{m.text}</Copy></dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-marigold">
        <div className="wrap py-16 md:py-24">
          <h2>Ready when you are</h2>
          <p className="read mt-5 text-xl">You can apply on your phone, on your break.</p>
          <div className="mt-7 flex flex-wrap gap-3"><ApplyButton /><CallButton className="bg-transparent hover:bg-white" /></div>
        </div>
      </section>
    </>
  );
}
