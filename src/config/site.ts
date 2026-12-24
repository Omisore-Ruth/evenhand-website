import { demo, needs } from "@/lib/needs";

const sample = <T,>(value: T): T | null => (demo ? value : null);

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/**
 * Everything about the agency that appears in more than one place.
 * For a real client, replace each sample(...) with the true value.
 * Outside demo mode, a missing value shows a [NEEDS CLIENT INFO] note.
 */
export const site = {
  // Working name and area, carried over from the first Evenhand demo.
  name: "Evenhand Home Care",
  shortName: "Evenhand",
  region: "Baltimore County",
  state: "Maryland",

  phone: sample("(410) 555-0142"), // 555-01xx numbers are reserved for fiction
  hours: sample("Monday to Friday, 8 am to 6 pm"),
  email: sample("hello@example.com"),
  fax: sample("(410) 555-0143"),
  address: sample({ street: "100 Sample Street", city: "Towson", state: "MD", zip: "21204" }),
  licenses: sample(["Sample license no. 00000"]),

  url: process.env.NEXT_PUBLIC_SITE_URL ?? (host ? `https://${host}` : "http://localhost:3000"),

  demo,
  credit: "Website by Ruth",

  /** While true, the site shows a draft notice and asks search engines not to list it. */
  draft: process.env.NEXT_PUBLIC_SITE_DRAFT !== "false",
};

export const phoneText = site.phone ?? needs("phone number");
export const hoursText = site.hours ?? needs("hours the phone is answered");
export const callHref = site.phone ? `tel:+1${site.phone.replace(/\D/g, "").replace(/^1/, "")}` : "/contact#call";

export const mainNav = [
  { href: "/services", label: "Services" },
  { href: "/how-care-starts", label: "How care starts" },
  { href: "/paying-for-care", label: "Paying for care" },
  { href: "/areas", label: "Areas we serve" },
  { href: "/about", label: "About" },
];

export const secondNav = [
  { href: "/professionals", label: "For healthcare professionals" },
  { href: "/careers", label: "Careers" },
];
