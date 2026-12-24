"use server";

import { applicationSchema, type Application, type ApplicationErrors, type ApplicationState } from "@/lib/application";

/* ==========================================================================
 * CONNECT JOB APPLICATIONS HERE
 *
 * Nothing is sent or saved yet, and applicants are told so. To connect it:
 *   1. Send `application` to the agency's hiring system. Keep its key in a
 *      server-only environment variable, without the NEXT_PUBLIC_ prefix.
 *   2. Return "delivered" only after that system confirms it. Throw if not.
 *   3. Add spam protection and a limit on repeat applications.
 *   4. Update /privacy to say where applications go and how long they're kept.
 * Never write the application to a log.
 * ======================================================================== */
async function deliverApplication(application: Application): Promise<"delivered" | "not-connected"> {
  void application;
  return "not-connected";
}

export async function submitApplication(_previous: ApplicationState, form: FormData): Promise<ApplicationState> {
  const result = applicationSchema.safeParse({ ...Object.fromEntries(form), shifts: form.getAll("shifts") });
  if (!result.success) {
    const errors: ApplicationErrors = {};
    for (const issue of result.error.issues) errors[issue.path[0] as keyof Application] ??= issue.message;
    return { status: "invalid", errors };
  }
  try {
    return { status: await deliverApplication(result.data) };
  } catch {
    return { status: "failed" };
  }
}
