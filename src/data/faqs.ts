import { needs } from "@/lib/needs";
import type { Faq } from "./services";

export const homeFaqs: Faq[] = [
  { q: "What’s the difference between home care and home health?", a: "Home health is medical care from a nurse or therapist, on a doctor’s order. Home care is help with daily life, such as washing, meals and company. Many people need some of each." },
  { q: "How do I know it’s time to get help?", a: "Look for small changes: missed pills, the same clothes for days, less food in the fridge, new bruises, or bills left unopened. If you’re asking the question, it’s a good time to call." },
  { q: "What if Mom doesn’t like the caregiver?", a: "Tell us. It happens, and it doesn’t have to be anyone’s fault. We’ll look for a better match." },
  { q: "What happens if the caregiver is sick?", a: `Ask any agency this before you sign. ${needs("backup plan when a caregiver can’t come", "Our answer: we call you first, then send someone who has read the care plan.")}` },
  { q: "Do we have to sign a long contract?", a: needs("contract length and notice period", "No. You can stop with seven days’ notice.") },
];
