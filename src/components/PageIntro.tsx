import Link from "next/link";
import type { ReactNode } from "react";
import { Scene, type SceneId } from "@/components/art/Scene";
import { breadcrumbSchema, type Crumb } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { JsonLd } from "./JsonLd";

/** The top of every inner page. `scene` is the picture that shows what the page is about. */
export function PageIntro({ title, crumbs, scene, children }: { title: string; crumbs: Crumb[]; scene?: SceneId; children?: ReactNode }) {
  return (
    <div className="overflow-clip bg-marigold">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <div className={cn("wrap grid gap-x-10 pt-4", scene && "lg:grid-cols-[1fr_1fr]")}>
        <div className={scene ? "pb-6 lg:pb-20" : "pb-14 md:pb-20"}>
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
        {scene && <div className="self-end pb-8 max-lg:mx-auto max-lg:w-full max-lg:max-w-[23rem] lg:pb-10"><Scene id={scene} height={27} priority className="rise mx-auto" /></div>}
      </div>
    </div>
  );
}
