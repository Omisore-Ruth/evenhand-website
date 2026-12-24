import type { Metadata } from "next";
import { ApplicationForm } from "@/components/ApplicationForm";
import { Copy } from "@/components/Copy";
import { PageIntro } from "@/components/PageIntro";
import { phoneText, site } from "@/config/site";
import { hiringSteps } from "@/data/jobs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Apply for a job", `Apply for a caregiver, nursing or therapy job with ${site.name}. Seven quick questions, with no resume or account needed.`, "/careers/apply");

export default function Apply() {
  return (
    <>
      <PageIntro title="Apply for a job" crumbs={[{ name: "Careers", href: "/careers" }, { name: "Apply", href: "/careers/apply" }]} scene="call">
        <p>Seven quick questions. You don’t need a resume or an account.</p>
      </PageIntro>
      <div className="wrap grid gap-x-20 gap-y-14 pt-14 pb-section lg:grid-cols-[1.6fr_1fr]">
        <section aria-labelledby="form-title">
          <h2 id="form-title" className="mb-6 text-[2rem]">About you</h2>
          <ApplicationForm phone={site.phone} reply={hiringSteps[1].text} />
        </section>
        <section>
          <h2 className="text-[2rem]">What happens next</h2>
          <ol className="mt-6 space-y-5">
            {hiringSteps.slice(1).map((s) => <li key={s.title}><strong className="block text-plum">{s.title}</strong><Copy>{s.text}</Copy></li>)}
          </ol>
          <p className="mt-8">Prefer to talk? Call <Copy>{phoneText}</Copy>.</p>
        </section>
      </div>
    </>
  );
}
