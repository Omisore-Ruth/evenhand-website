/**
 * Demo mode fills gaps with made-up sample details, and a notice on every page says so.
 * For a real client, set NEXT_PUBLIC_SITE_DEMO=false. Every missing fact then shows as a marker.
 */
export const demo = process.env.NEXT_PUBLIC_SITE_DEMO !== "false";

/** Marks a fact only the agency can supply. `npm run needs-info` lists them all. */
export function needs(fact: string, sample?: string) {
  return demo && sample !== undefined ? sample : `[NEEDS CLIENT INFO: ${fact}]`;
}
