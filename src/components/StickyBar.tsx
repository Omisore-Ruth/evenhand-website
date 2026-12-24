"use client";

import { Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { callHref } from "@/config/site";

/** Phones and small tablets only. The footer leaves room for it. Job pages offer the next step for applicants instead. */
export function StickyBar() {
  const path = usePathname();
  const next = path === "/careers/apply" ? { href: "/careers", label: "See all jobs" }
    : path.startsWith("/careers/") ? { href: `/careers/apply?job=${path.split("/")[2]}`, label: "Apply" }
    : path === "/careers" ? { href: "/careers/apply", label: "Apply" }
    : { href: "/contact", label: "Request care" };
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
      <Button asChild variant="outline" className="hover:bg-mist"><a href={callHref}><Phone aria-hidden="true" />Call</a></Button>
      <Button asChild variant={path === "/careers/apply" ? "outline" : "default"}><Link href={next.href}>{next.label}</Link></Button>
    </nav>
  );
}
