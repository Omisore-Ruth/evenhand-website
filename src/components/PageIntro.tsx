import Link from "next/link";
import type { ReactNode } from "react";
import { breadcrumbSchema, type Crumb } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export function PageIntro({ title, crumbs, children }: { title: string; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <div className="wrap pt-6 pb-12 md:pb-16">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-2">
          {[{ name: "Home", href: "/" }, ...crumbs].map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === crumbs.length ? (
                <span aria-current="page">{c.name}</span>
              ) : (
                <Link href={c.href} className="inline-flex min-h-11 min-w-11 items-center underline underline-offset-4 hover:decoration-2">{c.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <h1 className="mt-6 max-w-[17ch] md:mt-10">{title}</h1>
      {children && <div className="read mt-7 text-xl">{children}</div>}
    </div>
  );
}
