import { z } from "zod";
import { jobs } from "@/data/jobs";
import { phoneNumber, zipCode } from "./consultation";

export const jobChoices: Record<string, string> = { ...Object.fromEntries(jobs.map((j) => [j.slug, j.title])), unsure: "I’m not sure yet" };
export const shiftChoices = { days: "Weekdays", evenings: "Evenings", nights: "Overnights", weekends: "Weekends" } as const;
export const credentialChoices = { none: "None yet", assistant: "Nursing assistant", nurse: "Nurse", therapist: "Therapist", other: "Something else" } as const;
export const contactChoices = { call: "Call me", text: "Text me" } as const;

const keys = <T extends object>(o: T) => Object.keys(o) as [Extract<keyof T, string>];

export const applicationSchema = z.object({
  job: z.enum(keys(jobChoices), { error: "Choose a job, or “I’m not sure yet.”" }),
  name: z.string().trim().min(1, "Enter your name.").max(100, "Use 100 characters or fewer."),
  phone: phoneNumber,
  contact: z.enum(keys(contactChoices), { error: "Choose call or text." }),
  zip: zipCode("Enter the 5-digit ZIP code where you live."),
  shifts: z.array(z.enum(keys(shiftChoices))).min(1, "Choose at least one time you can work."),
  credential: z.enum(keys(credentialChoices), { error: "Choose a license or certificate, or “None yet.”" }),
});

export type Application = z.infer<typeof applicationSchema>;
export type ApplicationErrors = Partial<Record<keyof Application, string>>;
export type ApplicationState = { status: "idle" | "delivered" | "not-connected" | "failed" | "invalid"; errors?: ApplicationErrors };
