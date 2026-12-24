import { needs } from "@/lib/needs";

/** The five kinds of care on the homepage scale. */
export const careItems = { nursing: "Nursing", therapy: "Therapy", washing: "Washing and dressing", meals: "Meals", company: "Company" } as const;
export type CareItem = keyof typeof careItems;
export type Cover = "yes" | "some" | "no";

export type Payer = { id: string; name: string; short: string; yes: string; no: string; carries: Record<CareItem, Cover>; covers: string; limits: string; next: string; accepted: string; link?: { href: string; label: string } };

export const payers: Payer[] = [
  {
    id: "medicare", name: "Medicare",
    short: "Pays for part-time nursing and therapy at home on a doctor’s order. Not for daily help on its own.",
    yes: "Pays for part-time nursing and therapy when a doctor orders it and leaving home is hard. An aide can help with washing while that care goes on.",
    no: "It doesn’t pay for daily help on its own.",
    carries: { nursing: "yes", therapy: "yes", washing: "some", meals: "no", company: "no" },
    covers: "Part-time skilled nursing, physical therapy and some other therapy, if a doctor orders it and leaving home is hard. If you qualify, you usually pay nothing for the visits. You pay 20% for equipment such as a walker, once any deductible is met.",
    limits: "It won’t pay for round-the-clock care. It also won’t pay for help with bathing, dressing or housework if that’s the only care you need.",
    next: "Ask the doctor whether your parent qualifies for home health. The agency has to be certified by Medicare.",
    accepted: needs("is the agency Medicare-certified?", "Sample answer: accepted."),
    link: { href: "https://www.medicare.gov/coverage/home-health-services", label: "Medicare’s page on home health" },
  },
  {
    id: "medicaid", name: "Medicaid",
    short: "Can pay for personal care at home if you qualify by income and by need.",
    yes: "Can pay for daily help at home, for people who qualify by income and by need.",
    no: "Rules and waiting lists depend on the program.",
    carries: { nursing: "yes", therapy: "some", washing: "yes", meals: "yes", company: "no" },
    covers: "In Maryland, programs such as Community First Choice can pay for help with daily tasks at home for people who have full Medicaid and need a high level of care.",
    limits: "You have to meet both the money rules and the medical rules. Approval takes time, so apply early.",
    next: "Call Maryland Access Point at 844-627-5465. It’s a free state service that explains the programs and how to apply.",
    accepted: needs("does the agency accept Maryland Medicaid, and which programs?", "Sample answer: accepted for some programs."),
    link: { href: "https://health.maryland.gov/mmcp/ltss/Pages/Community-First-Choice.aspx", label: "Maryland’s page on Community First Choice" },
  },
  {
    id: "insurance", name: "Private and long-term care insurance",
    short: "Health plans often cover nursing and therapy. Long-term care policies may cover daily help.",
    yes: "Health plans often cover nursing and therapy. A long-term care policy may cover daily help.",
    no: "Many policies have a waiting period and a daily limit.",
    carries: { nursing: "yes", therapy: "yes", washing: "some", meals: "some", company: "some" },
    covers: "Health insurance often covers nursing and therapy at home for a set time. A long-term care policy is different. It may pay a daily amount for help with things like bathing and meals.",
    limits: "Health plans may need to approve visits first. Many long-term care policies have a waiting period before they start to pay.",
    next: "Find the policy and look for “home care” and “elimination period.” We can go through it with you by phone.",
    accepted: needs("which insurance plans does the agency accept?", "Sample answer: call us with the plan’s name."),
  },
  {
    id: "va", name: "VA benefits",
    short: "Veterans enrolled in VA health care may get an aide at home or time off for a family caregiver.",
    yes: "Can pay for care at home for veterans enrolled in VA health care who meet its rules.",
    no: "There may be a copay, and not every service is offered everywhere.",
    carries: { nursing: "yes", therapy: "yes", washing: "yes", meals: "yes", company: "some" },
    covers: "The VA’s Homemaker and Home Health Aide program helps veterans who need a hand with daily tasks. Respite care may also be available, up to 30 days a year.",
    limits: "The veteran must be enrolled in VA health care and meet the VA’s rules. There may be a copay, and not every service is available everywhere.",
    next: "Ask the veteran’s VA social worker about both programs.",
    accepted: needs("does the agency work with the VA?", "Sample answer: accepted with a VA referral."),
    link: { href: "https://www.va.gov/geriatrics/pages/Homemaker_and_Home_Health_Aide_Care.asp", label: "The VA’s page on home health aides" },
  },
  {
    id: "private-pay", name: "Paying yourself",
    short: "You choose the help and the hours. Ask for the full price in writing before care starts.",
    yes: "Any help you like, for the hours you like.",
    no: "The cost adds up, so check every other option first.",
    carries: { nursing: "yes", therapy: "yes", washing: "yes", meals: "yes", company: "yes" },
    covers: "Anything we offer, at the hours you choose. Many families start with a few hours a week and add more later.",
    limits: "The cost adds up, so it’s worth checking every other option first. Some people qualify for more than one.",
    next: "Call us with the hours you have in mind and we’ll talk through what it would cost.",
    accepted: needs("hourly rates, minimum hours and deposit", "Sample price: $36 an hour, three-hour minimum."),
  },
];
