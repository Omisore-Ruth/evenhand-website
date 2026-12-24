import { Phone } from "lucide-react";
import Link from "next/link";
import { callHref, site } from "@/config/site";
import { Button } from "@/components/ui/button";

type Variant = "default" | "accent" | "outline";

/** `compact` drops the number where space is tight, on small laptops. */
export function CallButton({ variant = "outline", className, compact = false }: { variant?: Variant; className?: string; compact?: boolean }) {
  return (
    <Button asChild variant={variant} className={className}>
      <a href={callHref}>
        <Phone aria-hidden="true" />
        {site.phone ? <span>Call<span className={compact ? "sr-only xl:not-sr-only" : undefined}> {site.phone}</span></span> : "Call us"}
      </a>
    </Button>
  );
}

export function RequestButton({ variant = "default", className, who }: { variant?: Variant; className?: string; who?: string }) {
  return (
    <Button asChild variant={variant} className={className}>
      <Link href={who ? `/contact?for=${who}` : "/contact"}>Request a consultation</Link>
    </Button>
  );
}

export function ApplyButton({ job, variant = "default", className }: { job?: string; variant?: Variant; className?: string }) {
  return (
    <Button asChild variant={variant} className={className}>
      <Link href={job ? `/careers/apply?job=${job}` : "/careers/apply"}>{job ? "Apply for this job" : "Apply now"}</Link>
    </Button>
  );
}
