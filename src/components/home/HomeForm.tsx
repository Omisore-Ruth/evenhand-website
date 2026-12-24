"use client";

import { ConsultationForm } from "@/components/ConsultationForm";
import { useWho } from "./who";

export function HomeForm({ phone }: { phone: string | null }) {
  return <ConsultationForm phone={phone} who={useWho().who?.careFor} />;
}
