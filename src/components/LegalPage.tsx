import type { ReactNode } from "react";
import { PageIntro } from "./PageIntro";

export function LegalPage({ title, name, href, children }: { title: string; name: string; href: string; children: ReactNode }) {
  return (
    <>
      <PageIntro title={title} crumbs={[{ name, href }]}>
        <p className="rounded-lg bg-white p-5 text-lg font-bold">Draft. A lawyer or other qualified professional needs to review this page before the site goes live.</p>
      </PageIntro>
      <div className="wrap pt-10 pb-section"><div className="read prose-stack [&_h2]:mt-12 [&_h2]:text-[1.75rem]">{children}</div></div>
    </>
  );
}
