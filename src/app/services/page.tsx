import type { Metadata } from "next";
import Link from "next/link";
import { Scene } from "@/components/art/Scene";
import { Copy } from "@/components/Copy";
import { NextStep } from "@/components/NextStep";
import { PageIntro } from "@/components/PageIntro";
import { services } from "@/data/services";
import { needs } from "@/lib/needs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Home care services", "Nursing, physical therapy, personal care, companion care, respite and help after a hospital stay, in plain words.", "/services");

const groups = [
  { title: "Medical care at home", text: "A doctor orders it. A licensed nurse or therapist does it.", slugs: ["after-a-hospital-stay", "skilled-nursing", "physical-therapy"] },
  { title: "Help with daily life", text: "No doctor’s order needed. You choose the days and hours.", slugs: ["personal-care", "companion-care", "respite-care"] },
];

export default function Services() {
  return (
    <>
      <PageIntro title="Six ways we can help at home" crumbs={[{ name: "Services", href: "/services" }]} scene="services">
        <p>There are two kinds of care, and many families use both. The difference matters mostly for who pays.</p>
        <p className="mt-4 empty:hidden"><Copy>{needs("confirm which of these services the agency offers", "")}</Copy></p>
      </PageIntro>
      {groups.map((g, i) => (
        <section key={g.title} className={`py-section ${i === 0 ? "bg-mist" : ""}`}>
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3"><h2>{g.title}</h2><p className="max-w-[30rem]">{g.text}</p></div>
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {g.slugs.map((slug) => services.find((s) => s.slug === slug)!).map((s, k) => (
                <li key={s.slug} className={`group relative flex flex-col rounded-[30px] p-6 focus-within:outline-3 focus-within:outline-plum ${["bg-marigold", "bg-mint", "bg-rose"][(k + i) % 3]}`}>
                  <Scene id={s.image} sizes="(min-width: 768px) 28vw, 80vw" className="mx-auto h-52 w-auto max-w-full origin-bottom object-contain transition-transform duration-500 ease-(--spring) group-hover:scale-105 group-hover:-rotate-2" />
                  <h3 className="mt-5"><Link href={`/services/${s.slug}`} className="underline-offset-4 outline-none group-hover:underline after:absolute after:inset-0">{s.name}</Link></h3>
                  <p className="mt-2">{s.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <NextStep title="Not sure which one you need?" text="You don’t have to choose. Describe a normal day and we’ll suggest where to start." />
    </>
  );
}
