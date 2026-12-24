import type { Metadata } from "next";
import { CallButton } from "@/components/Actions";
import { ConsultationForm } from "@/components/ConsultationForm";
import { Copy } from "@/components/Copy";
import { PageIntro } from "@/components/PageIntro";
import { hoursText, phoneText, site } from "@/config/site";
import { needs } from "@/lib/needs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Request a consultation", "Ask for a call back about care at home. Six short questions, and no medical details needed.", "/contact");

export default function Contact() {
  return (
    <>
      <PageIntro title="Request a consultation" crumbs={[{ name: "Request a consultation", href: "/contact" }]} scene="call">
        <p>Answer six short questions and we’ll call you back. If you’d rather talk now, call us.</p>
      </PageIntro>
      <div className="wrap grid gap-x-20 gap-y-14 pt-14 pb-section lg:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="form-title">
          <h2 id="form-title" className="mb-6 text-[2rem]">Ask us to call you</h2>
          <ConsultationForm phone={site.phone} />
        </section>
        <section id="call" tabIndex={-1} aria-labelledby="call-title" className="focus:outline-none">
          <h2 id="call-title" className="text-[2rem]">Call us</h2>
          <dl className="mt-6 space-y-5">
            <div><dt className="font-bold">Phone</dt><dd><Copy>{phoneText}</Copy></dd></div>
            <div><dt className="font-bold">Hours</dt><dd><Copy>{hoursText}</Copy></dd></div>
            <div><dt className="font-bold">When we’ll call back</dt><dd><Copy>{needs("call-back time the agency can keep to", "The same working day, if you write before 4 pm")}</Copy></dd></div>
          </dl>
          {site.phone && <CallButton className="mt-7" />}
          <p className="read mt-8"><strong>In an emergency, call 911.</strong> Don’t wait for a call back.</p>
        </section>
      </div>
    </>
  );
}
