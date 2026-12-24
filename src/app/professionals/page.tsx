import type { Metadata } from "next";
import { CallButton } from "@/components/Actions";
import { Copy } from "@/components/Copy";
import { PageIntro } from "@/components/PageIntro";
import { hoursText, phoneText, site } from "@/config/site";
import { needs } from "@/lib/needs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Refer a patient", `For discharge planners, physicians and social workers: how to refer a patient to ${site.name}, and what to send.`, "/professionals");

export default function Professionals() {
  return (
    <>
      <PageIntro title="Refer a patient" crumbs={[{ name: "For healthcare professionals", href: "/professionals" }]} scene="refer">
        <p>For discharge planners, physicians and social workers. Call first, then send the paperwork.</p>
        <div className="mt-7"><CallButton variant="default" /></div>
      </PageIntro>
      <section className="on-plum bg-plum text-white">
        <dl className="wrap grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Referral phone", phoneText],
            ["Hours", hoursText],
            ["Fax", site.fax ?? needs("referral fax number")],
            ["Reply time", needs("how soon referrals get a yes or no", "Within two working hours")],
          ].map(([k, v]) => <div key={k}><dt className="font-bold">{k}</dt><dd className="mt-1"><Copy>{v}</Copy></dd></div>)}
        </dl>
      </section>
      <div className="wrap grid gap-x-20 gap-y-14 py-section lg:grid-cols-2">
        <section>
          <h2 className="text-[2.25rem]">Have ready for the call</h2>
          <ul className="plain-list read mt-6">
            <li>Discharge date, or when care needs to start</li>
            <li>ZIP code where the patient will be staying</li>
            <li>Which services are ordered</li>
            <li>Type of insurance</li>
            <li>Whether someone will be at home with them</li>
          </ul>
        </section>
        <section>
          <h2 className="text-[2.25rem]">Send by fax for nursing or therapy</h2>
          <ul className="plain-list read mt-6">
            <li>Signed order for home health</li>
            <li>Face-to-face visit note, for Medicare patients</li>
            <li>Medicine list and discharge summary</li>
            <li>Name and phone number of the doctor who will follow the plan</li>
            <li>Best contact for the patient or family</li>
          </ul>
        </section>
      </div>
      <section className="bg-marigold">
        <div className="wrap py-14">
          <h2 className="text-[2rem]">Don’t send patient details through this website</h2>
          <p className="read mt-4">Our consultation form is for families. Please use the phone or fax for anything that identifies a patient.</p>
          <CallButton variant="default" className="mt-6" />
        </div>
      </section>
    </>
  );
}
