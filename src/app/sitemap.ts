import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { jobs } from "@/data/jobs";
import { locations } from "@/data/locations";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/services", ...services.map((s) => `/services/${s.slug}`), "/how-care-starts", "/paying-for-care", "/about",
    "/areas", ...locations.map((l) => `/areas/${l.slug}`), "/professionals", "/careers", ...jobs.map((j) => `/careers/${j.slug}`), "/careers/apply", "/contact", "/privacy", "/accessibility",
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
