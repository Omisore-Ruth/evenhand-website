"use server";

import { consultationSchema, type Consultation, type ConsultationErrors, type ConsultationState } from "@/lib/consultation";

/* ==========================================================================
 * CONNECT THE FORM HERE
 *
 * Nothing is sent or saved yet, and visitors are told so. When the agency has
 * chosen a provider that suits HIPAA and signed its agreement:
 *   1. Send `request` to the provider below. Keep its key in a server-only
 *      environment variable, without the NEXT_PUBLIC_ prefix.
 *   2. Return "delivered" only after the provider confirms it has the request.
 *      Throw if it doesn't.
 *   3. Add spam protection and a limit on repeat requests.
 *   4. Update /privacy to say where requests go.
 * Never write the request to a log.
 * ======================================================================== */
async function deliverConsultation(request: Consultation): Promise<"delivered" | "not-connected"> {
  void request;
  return "not-connected";
}

export async function submitConsultation(_previous: ConsultationState, form: FormData): Promise<ConsultationState> {
  const result = consultationSchema.safeParse(Object.fromEntries(form));
  if (!result.success) {
    const errors: ConsultationErrors = {};
    for (const issue of result.error.issues) errors[issue.path[0] as keyof Consultation] ??= issue.message;
    return { status: "invalid", errors };
  }
  try {
    return { status: await deliverConsultation(result.data) };
  } catch {
    return { status: "failed" };
  }
}
