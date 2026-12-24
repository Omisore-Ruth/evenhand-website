import Link from "next/link";
import { mainNav, secondNav, site } from "@/config/site";
import { CallButton } from "./Actions";
import { MobileMenu } from "./MobileMenu";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  return (
    <>
      <aside aria-label="Site notice" className="on-plum bg-plum-deep text-white">
        <div className="wrap flex items-center justify-center gap-8 lg:justify-between">
          <p className="py-1.5 text-center text-[0.9375rem]">
            {site.draft && (site.demo ? "Sample agency: all details are made up" : "Draft site. Highlighted notes mark facts still to come.")}
          </p>
          <ul className="hidden gap-8 lg:flex">
            {secondNav.map((l) => (
              <li key={l.href}><Link href={l.href} className="inline-flex min-h-11 items-center text-base underline-offset-4 hover:underline">{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </aside>
      <header className="sticky top-0 z-40 bg-marigold">
        <div className="wrap flex items-center justify-between gap-6 py-2 lg:py-3.5">
          <Wordmark />
          <nav aria-label="Main" className="ml-auto hidden lg:block">
            <ul className="flex gap-5 whitespace-nowrap xl:gap-7">
              {mainNav.map((l) => (
                <li key={l.href}><Link href={l.href} className="inline-flex min-h-12 items-center border-b-3 border-transparent font-bold text-plum hover:border-plum">{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <CallButton variant="default" compact className="hidden lg:inline-flex" />
          <MobileMenu />
        </div>
      </header>
    </>
  );
}
