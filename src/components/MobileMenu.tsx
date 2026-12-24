"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { mainNav, secondNav } from "@/config/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" className="px-4 lg:hidden"><Menu aria-hidden="true" />Menu</Button>
      </SheetTrigger>
      <SheetContent aria-describedby={undefined}>
        <SheetHeader><SheetTitle className="pt-1 text-h3">Menu</SheetTitle></SheetHeader>
        <nav aria-label="Menu">
          <ul className="border-t border-line">
            {[...mainNav, ...secondNav, { href: "/contact", label: "Request a consultation" }].map((l) => (
              <li key={l.href} className="border-b border-line">
                <Link href={l.href} onClick={() => setOpen(false)} className="flex min-h-14 items-center px-4 text-lg font-bold text-plum hover:bg-mist">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
