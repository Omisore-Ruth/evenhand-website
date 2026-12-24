import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ApplyButton, CallButton } from "@/components/Actions";
import { Copy } from "@/components/Copy";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { getJob, jobs, jobTerms } from "@/data/jobs";
import { jobSchema, pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => jobs.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const job = getJob((await params).slug);
  return job ? pageMeta(`${job.title} jobs`, job.metaDescription, `/careers/${job.slug}`) : {};
}

export default async function JobPage({ params }: PageProps<"/careers/[slug]">) {
  const job = getJob((await params).slug);
  if (!job) notFound();
  const schema = jobSchema(job);

  return (
    <>
      {schema && <JsonLd data={schema} />}
      <PageIntro title={job.title} crumbs={[{ name: "Careers", href: "/careers" }, { name: job.title, href: `/careers/${job.slug}` }]} scene={job.slug === "registered-nurse" ? "nursing" : job.slug === "physical-therapist" ? "therapy" : "careers"}>
        <p>{job.summary}</p>
        <dl className="mt-7 space-y-4 border-l-4 border-marigold pl-6">
          <div><dt className="text-lg">Pay</dt><dd className="font-heading text-[1.75rem] leading-tight font-bold text-plum"><Copy>{job.pay}</Copy></dd></div>
          <div><dt className="text-lg">Hours</dt><dd><Copy>{job.hours}</Copy></dd></div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3"><ApplyButton job={job.slug} /><CallButton /></div>
      </PageIntro>
      <div className="bg-mist">
        <div className="wrap grid gap-x-20 gap-y-14 py-section lg:grid-cols-2">
          <section className="read">
            <h2>What you’ll do</h2>
            <ul className="plain-list mt-6">{job.day.map((d) => <li key={d}>{d}</li>)}</ul>
          </section>
          <section className="read">
            <h2>What you need</h2>
            <ul className="plain-list mt-6">{job.need.map((n) => <li key={n}>{n}</li>)}</ul>
          </section>
        </div>
      </div>
      <section className="wrap grid gap-x-20 gap-y-8 py-section lg:grid-cols-[1fr_1.7fr]">
        <h2>What you get</h2>
        <dl className="grid gap-x-12 gap-y-7 sm:grid-cols-2">
          {jobTerms.map((t) => <div key={t.title}><dt className="text-xl font-bold text-plum">{t.title}</dt><dd className="mt-1"><Copy>{t.text}</Copy></dd></div>)}
        </dl>
      </section>
      <section className="bg-marigold">
        <div className="wrap py-16">
          <h2>Sound like you?</h2>
          <p className="read mt-5 text-xl">Seven quick questions, and no resume needed.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ApplyButton job={job.slug} />
            <Link href="/careers" className="text-link inline-flex min-h-11 items-center">See all jobs</Link>
          </div>
        </div>
      </section>
    </>
  );
}
