import Link from "next/link";
import { mainNav, secondNav, site } from "@/config/site";
import { CallButton } from "./Actions";
import { MobileMenu } from "./MobileMenu";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  return (
    <header>
      {site.draft && (
        <p className="bg-ink px-5 py-2 text-center text-base text-white">
          {site.demo ? "Demo site. Evenhand is a sample agency, and its contact details, prices and policies are made up." : "Draft site. Highlighted notes mark facts still to come."}
        </p>
      )}
      <div className="hidden bg-mist lg:block">
        <ul className="wrap flex justify-end gap-8">
          {secondNav.map((l) => (
            <li key={l.href}><Link href={l.href} className="inline-flex min-h-11 items-center text-base underline-offset-4 hover:underline">{l.label}</Link></li>
          ))}
        </ul>
      </div>
      <div className="wrap flex items-center justify-between gap-6 py-3 lg:py-4">
        <Wordmark />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-4 whitespace-nowrap xl:gap-8">
            {mainNav.map((l) => (
              <li key={l.href}><Link href={l.href} className="inline-flex min-h-12 items-center font-bold text-plum underline-offset-8 hover:underline">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <CallButton variant="default" compact className="hidden lg:inline-flex" />
        <MobileMenu />
      </div>
    </header>
  );
}
