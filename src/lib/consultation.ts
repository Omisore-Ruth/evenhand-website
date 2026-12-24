import { z } from "zod";

export const careFor = { parent: "My parent", spouse: "My spouse", myself: "Myself", patient: "A patient", other: "Someone else" } as const;
export const callTimes = { any: "Any time", morning: "Morning", afternoon: "Afternoon", evening: "4 to 6 pm" } as const;

const keys = <T extends object>(o: T) => Object.keys(o) as [Extract<keyof T, string>];

export const phoneNumber = z.string().trim().max(30, "Enter a shorter phone number.")
  .refine((v) => /^1?\d{10}$/.test(v.replace(/[\s().+-]/g, "")), "Enter a 10-digit phone number, such as 410 555 0100.");
export const zipCode = (message: string) => z.string().trim().regex(/^\d{5}$/, message);

export const consultationSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100, "Use 100 characters or fewer."),
  phone: phoneNumber,
  email: z.union([z.literal(""), z.email("Enter an email like name@example.com, or leave it blank.").max(200)]),
  zip: zipCode("Enter the 5-digit ZIP code where care is needed."),
  careFor: z.enum(keys(careFor), { error: "Choose who the care is for." }),
  callTime: z.enum(keys(callTimes), { error: "Choose the best time to call." }),
});

export type Consultation = z.infer<typeof consultationSchema>;
export type ConsultationErrors = Partial<Record<keyof Consultation, string>>;
export type ConsultationState = { status: "idle" | "delivered" | "not-connected" | "failed" | "invalid"; errors?: ConsultationErrors };
