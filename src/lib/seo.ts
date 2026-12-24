import type { Metadata } from "next";
import { site } from "@/config/site";
import type { Job } from "@/data/jobs";
import type { Faq } from "@/data/services";

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: "en_US", type: "website" },
  };
}

const absolute = (path: string) => new URL(path, site.url).toString();
const missing = (text: string) => text.includes("[NEEDS CLIENT INFO");

export type Crumb = { name: string; href: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", href: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem", position: i + 1, name: c.name, item: absolute(c.href),
    })),
  };
}

/** Leaves out any answer the agency hasn't supplied yet. */
export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.filter((f) => !missing(f.a)).map((f) => ({
      "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

// schema.org has no "HomeHealthCareService" type, so the agency is a LocalBusiness.
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": absolute("/#agency"),
    name: site.name,
    url: absolute("/"),
    areaServed: { "@type": "AdministrativeArea", name: `${site.region}, ${site.state}` },
    ...(!site.demo && site.phone && { telephone: site.phone }),
    ...(!site.demo && site.email && { email: site.email }),
    ...(!site.demo && site.address && {
      address: {
        "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city,
        addressRegion: site.address.state, postalCode: site.address.zip, addressCountry: "US",
      },
    }),
  };
}

export function serviceSchema(service: { name: string; summary: string; path: string; area?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.summary,
    url: absolute(service.path),
    areaServed: { "@type": "AdministrativeArea", name: service.area ?? `${site.region}, ${site.state}` },
    provider: { "@type": "LocalBusiness", "@id": absolute("/#agency"), name: site.name },
  };
}

/** Null until the job is a real, dated opening at a real address. Sample jobs must never reach job search sites. */
export function jobSchema(job: Job) {
  if (site.demo || !job.posting || !site.address) return null;
  const { datePosted, minPay, maxPay, per, type } = job.posting;
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: [job.summary, "What you’ll do:", ...job.day, "What you need:", ...job.need].map((t) => `<p>${t}</p>`).join(""),
    datePosted,
    employmentType: type,
    url: absolute(`/careers/${job.slug}`),
    hiringOrganization: { "@type": "Organization", name: site.name, sameAs: absolute("/") },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city,
        addressRegion: site.address.state, postalCode: site.address.zip, addressCountry: "US",
      },
    },
    baseSalary: {
      "@type": "MonetaryAmount", currency: "USD",
      value: { "@type": "QuantitativeValue", minValue: minPay, maxValue: maxPay, unitText: per },
    },
  };
}
