"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { FormResult } from "@/components/FormResult";
import { Choices, TextField } from "@/components/form-fields";
import { Button } from "@/components/ui/button";
import { applicationSchema, contactChoices, credentialChoices, jobChoices, shiftChoices, type Application, type ApplicationState } from "@/lib/application";
import { submitApplication } from "@/server/application";

const idle: ApplicationState = { status: "idle" };

export function ApplicationForm({ phone, reply }: { phone: string | null; reply: string }) {
  const [state, action, sending] = useActionState(submitApplication, idle);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const { register, handleSubmit, setValue, formState } = useForm<Application>({
    resolver: zodResolver(applicationSchema),
    defaultValues: { name: "", phone: "", zip: "", shifts: [], contact: "call" },
  });

  // Carries the job over from its own page.
  useEffect(() => {
    const job = new URLSearchParams(window.location.search).get("job");
    if (job && Object.hasOwn(jobChoices, job)) setValue("job", job);
  }, [setValue]);

  useEffect(() => {
    if (state.status !== "idle") resultRef.current?.focus();
  }, [state]);

  if (state.status === "delivered" || state.status === "not-connected") {
    return (
      <FormResult ref={resultRef} delivered={state.status === "delivered"} title="We have your application" notSent="Your application was not sent" phone={phone}>
        {reply}
      </FormResult>
    );
  }

  const error = (field: keyof Application) => formState.errors[field]?.message ?? state.errors?.[field];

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
      {(state.status === "failed" || state.status === "invalid") && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-lg border-2 border-error p-5 focus:outline-none">
          {state.status === "failed" ? "Your application didn’t go through. Your answers are still here. Try again, or call us." : "Some answers need fixing. They’re marked below."}
        </div>
      )}
      <Choices legend="Which job?" options={jobChoices} field={register("job")} error={error("job")} />
      <TextField label="Your name" autoComplete="name" field={register("name")} error={error("name")} />
      <TextField label="Mobile number" type="tel" autoComplete="tel" field={register("phone")} error={error("phone")} className="max-w-80" />
      <Choices legend="How should we reach you about this job?" options={contactChoices} field={register("contact")} error={error("contact")} />
      <TextField label="ZIP code where you live" inputMode="numeric" autoComplete="postal-code" field={register("zip")} error={error("zip")} className="max-w-44" />
      <Choices multiple legend="When can you work? Choose all that fit." options={shiftChoices} field={register("shifts")} error={error("shifts")} />
      <Choices legend="License or certificate" options={credentialChoices} field={register("credential")} error={error("credential")} />
      <p className="read">Please don&rsquo;t send your Social Security number, date of birth or health details here.</p>
      <Button type="submit" aria-disabled={sending} className="w-full sm:w-auto">{sending ? "Sending…" : "Send application"}</Button>
    </form>
  );
}
