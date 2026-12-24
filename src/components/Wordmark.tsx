import Link from "next/link";
import { site } from "@/config/site";
import { Mark } from "./Mark";

export function Wordmark({ onPlum = false }: { onPlum?: boolean }) {
  return (
    <Link href="/" className={`wordmark inline-flex min-h-12 items-center gap-2.5 font-heading text-[1.75rem] leading-none font-bold tracking-[-0.025em] ${onPlum ? "text-white [&_.h]:stroke-white! [&_svg]:[--mt:var(--color-marigold)]" : "text-plum [&_svg]:[--mt:#fff]"}`}>
      <Mark className="w-11" />
      {site.shortName}
      <span className="sr-only"> home page</span>
    </Link>
  );
}
