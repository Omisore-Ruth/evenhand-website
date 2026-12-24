"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { FormResult } from "@/components/FormResult";
import { Choices, TextField } from "@/components/form-fields";
import { callTimes, careFor, consultationSchema, type Consultation, type ConsultationState } from "@/lib/consultation";
import { submitConsultation } from "@/server/consultation";

const idle: ConsultationState = { status: "idle" };

export function ConsultationForm({ phone, who }: { phone: string | null; who?: Consultation["careFor"] }) {
  const [state, action, sending] = useActionState(submitConsultation, idle);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const { register, handleSubmit, setValue, formState } = useForm<Consultation>({
    resolver: zodResolver(consultationSchema),
    defaultValues: { name: "", phone: "", email: "", zip: "", callTime: "any" },
  });

  // Carries the choice over from "Who needs care?".
  useEffect(() => {
    const who = new URLSearchParams(window.location.search).get("for");
    if (who && who in careFor) setValue("careFor", who as Consultation["careFor"]);
  }, [setValue]);

  // On the homepage, the care finder answers this question first.
  useEffect(() => {
    if (who) setValue("careFor", who);
  }, [who, setValue]);

  useEffect(() => {
    if (state.status !== "idle") resultRef.current?.focus();
  }, [state]);

  if (state.status === "delivered" || state.status === "not-connected") {
    return (
      <FormResult ref={resultRef} delivered={state.status === "delivered"} title="We have your request" notSent="Your request was not sent" phone={phone}>
        We&rsquo;ll call at the time you chose. If things change before then, call us.
      </FormResult>
    );
  }

  const error = (field: keyof Consultation) => formState.errors[field]?.message ?? state.errors?.[field];

  return (
    <form
      ref={formRef}
      action={action}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (sending) return;
        void handleSubmit(() => startTransition(() => action(new FormData(formRef.current!))))(e);
      }}
      className="space-y-7"
    >
      <p className="rounded-lg bg-mist p-5 font-bold">Please don&rsquo;t include medical details here.</p>
      {(state.status === "failed" || state.status === "invalid") && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-lg border-2 border-error p-5 focus:outline-none">
          {state.status === "failed" ? "Your request didn’t go through. Your answers are still here. Try again, or call us." : "Some answers need fixing. They’re marked below."}
        </div>
      )}
      <TextField label="Your name" autoComplete="name" field={register("name")} error={error("name")} />
      <TextField label="Phone number" type="tel" autoComplete="tel" field={register("phone")} error={error("phone")} className="max-w-80" />
      <TextField label="Email (optional)" type="email" autoComplete="email" field={register("email")} error={error("email")} />
      <TextField label="ZIP code where care is needed" inputMode="numeric" field={register("zip")} error={error("zip")} className="max-w-44" />
      <Choices legend="Who is the care for?" options={careFor} field={register("careFor")} error={error("careFor")} />
      <Choices legend="Best time to call" options={callTimes} field={register("callTime")} error={error("callTime")} />
      <Button type="submit" aria-disabled={sending} className="w-full sm:w-auto">{sending ? "Sending…" : "Request a consultation"}</Button>
    </form>
  );
}
