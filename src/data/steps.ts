export type CareStep = { title: string; short: string; detail: string; have: string };

export const careSteps: CareStep[] = [
  { title: "First call", short: "You tell us what’s happening. We ask a few questions and say whether we’re the right people to help.",
    detail: "You’ll talk to a care coordinator. They’ll ask who needs help, what has changed, and which parts of the day are hardest. If another service would suit you better, they’ll say so.",
    have: "The address where care is needed, and the name of the insurance. Nothing else yet." },
  { title: "Home assessment", short: "A nurse visits, looks around the house, and listens to the person who needs care.",
    detail: "The nurse talks with the person who needs care first, then with family. They look at stairs, the bathroom, the bed and the medicines. It’s a good time to ask anything.",
    have: "Medicine bottles, discharge papers if there are any, and insurance cards." },
  { title: "Care plan", short: "We write down who comes, when, what they’ll do, and what it costs. You approve it first.",
    detail: "The plan is in plain words. It lists the visits, the tasks, the price, and who to call if something goes wrong. For nursing and therapy, the doctor approves it too. Nothing starts until you say yes.",
    have: "Anyone who should be part of the decision, in the room or on the phone." },
  { title: "First visit", short: "The caregiver you’ve met arrives. We call you afterward to ask how it went.",
    detail: "The caregiver arrives knowing the plan, the pets and how the coffee is made. The first visit is often a little awkward, and that’s normal. We call you afterward, and we change what isn’t working.",
    have: "A spot for the caregiver’s notes, and a way for them to get in." },
];
