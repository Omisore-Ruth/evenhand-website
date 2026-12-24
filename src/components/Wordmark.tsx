import Link from "next/link";
import { site } from "@/config/site";

export function Wordmark() {
  return (
    <Link href="/" className="inline-flex min-h-12 items-center font-heading text-[1.75rem] leading-none font-extrabold tracking-[-0.04em] text-plum">
      {site.shortName}
      <span className="sr-only"> home page</span>
    </Link>
  );
}
