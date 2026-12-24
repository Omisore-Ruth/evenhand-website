import { needs } from "@/lib/needs";

export type Job = {
  slug: string;
  title: string;
  summary: string;
  metaDescription: string;
  /** Always show pay. Maryland asks employers to post a pay range and benefits. */
  pay: string;
  hours: string;
  day: string[];
  need: string[];
  /** Fill this in for a real opening and the page adds job details that search engines can list. */
  posting: { datePosted: string; minPay: number; maxPay: number; per: "HOUR" | "YEAR"; type: "FULL_TIME" | "PART_TIME" } | null;
};

export const jobs: Job[] = [
  {
    slug: "personal-care-aide",
    title: "Personal care aide",
    summary: "Help one person at a time with washing, dressing, meals and getting around.",
    metaDescription: "Personal care aide jobs in Baltimore County, MD. See the pay, the hours and what a shift is like, then apply from your phone.",
    pay: needs("pay range for personal care aides", "$18 to $20 an hour (sample)"),
    hours: needs("shifts for personal care aides", "Days, evenings and weekends. Full or part time."),
    day: ["Help someone wash, dress and get to the kitchen safely", "Make a meal they’ll actually eat", "Remind them to take medicine that’s already set out", "Write a short note about how the visit went"],
    need: ["You’re 18 or older and allowed to work in the US", "You can help someone stand, and work on your feet", "You can get to visits on time", "Paid experience helps. So does caring for your own family."],
    posting: null,
  },
  {
    slug: "nursing-assistant",
    title: "Certified nursing assistant",
    summary: "Hands-on care for people with more complex needs, with a nurse you can call.",
    metaDescription: "CNA and GNA jobs in home care in Baltimore County, MD. See the pay, the hours and what you need, then apply from your phone.",
    pay: needs("pay range for nursing assistants", "$20 to $23 an hour (sample)"),
    hours: needs("shifts for nursing assistants", "Days, evenings and overnights. Full or part time."),
    day: ["Help with bathing, transfers and walking", "Take vital signs when the care plan calls for it", "Spot small changes and tell the nurse", "Keep simple, clear notes"],
    need: ["A current Maryland nursing assistant certificate", "You’re 18 or older and allowed to work in the US", "You’re comfortable working alone in someone’s home", "You can get to visits on time"],
    posting: null,
  },
  {
    slug: "registered-nurse",
    title: "Registered nurse",
    summary: "Assess, teach and treat people at home, and lead the aides who see them every day.",
    metaDescription: "Home health registered nurse jobs in Baltimore County, MD. See the pay, the hours and what the work involves, then apply.",
    pay: needs("pay range for registered nurses", "$40 to $48 an hour (sample)"),
    hours: needs("shifts and on-call duty for nurses", "Weekdays, with one on-call weekend a month."),
    day: ["Visit people at home for wound care, injections and check-ins", "Write care plans in words the family understands", "Teach families what to watch for", "Call the doctor when something has changed"],
    need: ["A current Maryland or compact nursing license", "A year or more of nursing experience", "You’re comfortable making decisions on your own", "A driver’s license and a car you can use"],
    posting: null,
  },
  {
    slug: "physical-therapist",
    title: "Physical therapist",
    summary: "Help people get steady on their own stairs, not a set in a clinic.",
    metaDescription: "Home health physical therapist jobs in Baltimore County, MD. See the pay, the hours and what the work involves, then apply.",
    pay: needs("pay range for physical therapists", "$46 to $54 an hour (sample)"),
    hours: needs("schedule for physical therapists", "Weekdays. You plan your own visits."),
    day: ["Test balance, strength and walking at home", "Practice the bed, the bathroom and the front steps", "Suggest simple changes that prevent falls", "Send clear updates to the doctor"],
    need: ["A current Maryland or compact physical therapy license", "Experience with older adults", "A driver’s license and a car you can use"],
    posting: null,
  },
];

export const getJob = (slug: string) => jobs.find((j) => j.slug === slug);

export const jobTerms = [
  { title: "Pay for travel", text: needs("is travel between visits paid?", "Time and mileage between visits are paid.") },
  { title: "Benefits", text: needs("benefits offered, and who qualifies", "Health insurance and paid time off for full-time staff. Sick leave for everyone.") },
  { title: "Training", text: needs("training offered, and is it paid?", "Paid orientation, plus paid training during the year.") },
  { title: "Payday", text: needs("how often staff are paid", "Every week, on Friday.") },
];

export const hiringSteps = [
  { title: "Apply", text: "Seven quick questions. No resume or account needed." },
  { title: "Talk", text: needs("how soon applicants hear back", "We call or text within one working day, and set a time to meet that week.") },
  { title: "Checks", text: "We check references, background and any license. We’ll tell you what we need and why." },
  { title: "First shift", text: needs("what support new staff get on their first shift", "You meet the client first, and an experienced caregiver comes with you.") },
];

export const firstMonths = [
  { when: "First week", text: needs("first-week check-in", "Your coordinator calls after your first shift.") },
  { when: "First month", text: needs("first-month check-in", "You sit down together. If a client or schedule isn’t working, we change it.") },
  { when: "Three months", text: needs("three-month review", "We talk about pay, training and what you’d like to do next.") },
];
