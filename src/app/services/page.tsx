import type { Metadata } from "next";
import Link from "next/link";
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
      <PageIntro title="Six ways we can help at home" crumbs={[{ name: "Services", href: "/services" }]}>
        <p>There are two kinds of care, and many families use both. The difference matters mostly for who pays.</p>
        <p className="mt-4 empty:hidden"><Copy>{needs("confirm which of these services the agency offers", "")}</Copy></p>
      </PageIntro>
      {groups.map((g, i) => (
        <section key={g.title} className={i === 0 ? "bg-mist" : ""}>
          <div className="wrap grid gap-8 py-section lg:grid-cols-[1fr_1.7fr] lg:gap-20">
            <div><h2>{g.title}</h2><p className="read mt-5">{g.text}</p></div>
            <ul className="space-y-10">
              {g.slugs.map((slug) => services.find((s) => s.slug === slug)!).map((s) => (
                <li key={s.slug}>
                  <h3><Link href={`/services/${s.slug}`} className="inline-flex min-h-11 items-center underline decoration-marigold-deep decoration-2 underline-offset-[6px] hover:decoration-4">{s.name}</Link></h3>
                  <p className="read mt-1">{s.summary}</p>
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
