import type { Metadata } from "next";
import Link from "next/link";
import { Copy } from "@/components/Copy";
import { FaqList } from "@/components/FaqList";
import { CareFinder } from "@/components/home/CareFinder";
import { FrontDoor } from "@/components/home/FrontDoor";
import { HomeForm } from "@/components/home/HomeForm";
import { Journey } from "@/components/home/Journey";
import { LevelSteps } from "@/components/home/LevelSteps";
import { WhoName, WhoProvider } from "@/components/home/who";
import { WhoPays } from "@/components/home/WhoPays";
import { AreaMap } from "@/components/map/AreaMap";
import { JsonLd } from "@/components/JsonLd";
import { callHref, hoursText, phoneText, site } from "@/config/site";
import { homeFaqs } from "@/data/faqs";
import { locations, places } from "@/data/locations";
import { payers } from "@/data/payers";
import { careSteps } from "@/data/steps";
import { needs } from "@/lib/needs";
import { businessSchema, pageMeta } from "@/lib/seo";
import "./home.css";

export const metadata: Metadata = {
  ...pageMeta(
    `Home care and nursing in ${site.region}, MD | ${site.name}`,
    `Nurses, therapists and caregivers for older adults at home in ${site.region}, Maryland. Call or request a consultation.`,
    "/",
  ),
  title: { absolute: `Home care and nursing in ${site.region}, MD | ${site.name}` },
};

const checks = [
  { title: "We’ve met them", text: "Face to face, before they’re hired." },
  { title: "We’ve called the people they worked for", text: "And run a criminal background check." },
  { title: "We’ve checked the license", text: "For every nurse and therapist, with the state." },
  { title: "You’ve met them too", text: "Before the first visit. If it isn’t right, we look again." },
];

export default function Home() {
  return (
    <WhoProvider>
      <JsonLd data={businessSchema()} />
      <div className="home">
        <Journey region={site.region} />
        <CareFinder />

        <section>
          <div className="w">
            <div className="vh">
              <h2>Four steps to steady</h2>
              <Link className="text-link inline-flex min-h-11 items-center" href="/how-care-starts">What happens at each step</Link>
            </div>
            <LevelSteps steps={careSteps} />
          </div>
        </section>

        <section className="door">
          <div className="w dr">
            <FrontDoor />
            <div>
              <h2>Know who’s at the door</h2>
              <ul className="ck">{checks.map((c) => <li key={c.title}><b>{c.title}</b>{c.text}</li>)}</ul>
              <p className="empty:hidden"><Copy>{needs("confirm these checks, and add any others such as driving record or TB test", "")}</Copy></p>
            </div>
          </div>
        </section>

        <section className="paying">
          <div className="w">
            <div className="vh"><h2>Who carries the cost?</h2><p>Pull a card from the wallet and watch the scale.</p></div>
            <WhoPays payers={payers.map(({ id, name, yes, no, carries }) => ({ id, name: id === "insurance" ? "Insurance" : name, yes, no, carries }))} />
            <p className="pn">Rules change, and plans differ. We check yours with you before care starts. <Link className="text-link" href="/paying-for-care">More about paying for care</Link></p>
          </div>
        </section>

        <section className="bg-mint">
          <div className="w">
            <div className="vh mb-9"><h2>Are you on our route?</h2><p>Check your ZIP code, or explore the map.</p></div>
            <AreaMap places={places} phone={site.phone} />
          </div>
        </section>

        <section className="bg-mist">
          <div className="w grid gap-x-20 gap-y-8 lg:grid-cols-[1fr_1.8fr]">
            <h2>Before you call</h2>
            <FaqList faqs={homeFaqs} />
          </div>
        </section>

        <section id="talk" className="bg-marigold">
          <div className="w grid items-start gap-x-20 gap-y-10 lg:grid-cols-2">
            <div>
              <h2>Let’s talk about <WhoName /></h2>
              <a href={callHref} className="mt-7 inline-block font-heading text-[clamp(2.25rem,4.6vw,3.6rem)] leading-none font-bold tracking-[-0.03em] text-plum underline decoration-4 underline-offset-8"><Copy>{phoneText}</Copy></a>
              <p className="mt-5"><Copy>{hoursText}</Copy></p>
              <p className="read mt-5">We visit homes in {locations.map((l, i) => <span key={l.slug}>{i > 0 && (i === locations.length - 1 ? " and " : ", ")}<Link className="font-bold text-plum underline underline-offset-4" href={`/areas/${l.slug}`}>{l.name}</Link></span>)}. Somewhere else in {site.region}? Ask us.</p>
              <p className="mt-5"><strong>In an emergency, call 911.</strong></p>
            </div>
            <div className="rounded-[30px] bg-white p-6 sm:p-10"><HomeForm phone={site.phone} /></div>
          </div>
        </section>
      </div>
    </WhoProvider>
  );
}
