import type { Metadata } from "next";
import Link from "next/link";
import { CallButton } from "@/components/Actions";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap py-section">
      <h1 className="max-w-[16ch]">We can’t find that page</h1>
      <p className="read mt-6 text-xl">The link may be old, or the address may have a typo. If you’re looking for care, start with our services.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild><Link href="/services">See our services</Link></Button>
        <CallButton />
      </div>
    </div>
  );
}
