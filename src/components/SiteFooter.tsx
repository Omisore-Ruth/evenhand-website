import Link from "next/link";
import { hoursText, mainNav, phoneText, secondNav, site } from "@/config/site";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { needs } from "@/lib/needs";
import { Copy } from "./Copy";
import { Wordmark } from "./Wordmark";

const columns = [
  { title: "Services", links: services.map((s) => ({ href: `/services/${s.slug}`, label: s.name })) },
  { title: "Areas", links: locations.map((l) => ({ href: `/areas/${l.slug}`, label: l.name })) },
  { title: "More", links: [...mainNav.slice(1, 3), mainNav[4], ...secondNav, { href: "/privacy", label: "Privacy" }, { href: "/accessibility", label: "Accessibility" }] },
];

export function SiteFooter() {
  const address = site.address ? `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}` : needs("office address");
  const licenses = site.licenses ? site.licenses.join(", ") : needs("licenses and accreditations");
  return (
    <footer className="on-plum bg-plum-deep text-white pb-24 lg:pb-0">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="max-w-sm space-y-3">
          <Wordmark onPlum />
          <p>Phone: <Copy>{phoneText}</Copy></p>
          <p>Hours: <Copy>{hoursText}</Copy></p>
          <p>Office: <Copy>{address}</Copy></p>
          <p>Licenses: <Copy>{licenses}</Copy></p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="text-xl tracking-normal text-white">{c.title}</h2>
            <ul className="mt-2">
              {c.links.map((l) => (
                <li key={l.href}><Link href={l.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{l.label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-2 border-t border-white/30 py-6">
          <p>In an emergency, call 911. This site isn&rsquo;t watched around the clock.</p>
          <p>{site.credit}</p>
        </div>
      </div>
    </footer>
  );
}
