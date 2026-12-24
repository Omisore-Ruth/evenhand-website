import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Drafts are kept out of search by a noindex tag in the layout, which crawlers must be allowed to read.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: new URL("/sitemap.xml", site.url).toString() };
}
