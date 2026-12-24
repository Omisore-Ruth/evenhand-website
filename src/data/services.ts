import { needs } from "@/lib/needs";
import type { SceneId } from "@/components/art/Scene";
import type { ImageId } from "./images";

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  /** How a family would say it. Used on the homepage. */
  situation: string;
  headline: string;
  summary: string;
  metaDescription: string;
  image: ImageId & SceneId;
  what: string[];
  helps: string[];
  visit: { title: string; text: string }[];
  paid: string[];
  faqs: Faq[];
};

// Working list. The agency still has to confirm which of these it offers.
export const services: Service[] = [
  {
    slug: "after-a-hospital-stay",
    name: "Care after a hospital stay",
    situation: "Mom is coming home from the hospital",
    headline: "The first weeks home from the hospital",
    summary: "Nurses, therapists and aides who pick up where the hospital left off.",
    metaDescription: "Home care after a hospital stay in Baltimore County: nursing, therapy and daily help planned around the discharge papers.",
    image: "hospital",
    what: [
      "Coming home is a relief. It is also when people juggle new pills, sore wounds and tired legs without a nurse down the hall.",
      "We read the discharge papers with you, turn them into a plan for each day, and send the right person for each part of it. That may be a nurse, a therapist, an aide, or all three.",
    ],
    helps: [
      "Someone going home after surgery, a fall, a stroke or a serious infection",
      "Families who have been given a discharge date and not much else",
      "Anyone who has been back to the hospital more than once and wants to break the pattern",
    ],
    visit: [
      { title: "Go through the discharge papers", text: "We compare the hospital’s medicine list with the bottles at home and call the doctor about anything that doesn’t match." },
      { title: "Check on healing", text: "A nurse looks at the wound or the symptoms that led to the stay, and writes down what changed." },
      { title: "Make the house work", text: "We look at stairs, rugs, the bathroom and the bed, and fix what we can that day." },
      { title: "Agree what to watch for", text: "You get a short written list: what is normal, what needs a call to us, and what needs 911." },
    ],
    paid: [
      "Medicare may cover part-time nursing and therapy at home if a doctor orders it and leaving home is hard. You don’t need to have stayed in the hospital first.",
      "Help with bathing, meals and errands is usually paid for another way, unless it comes alongside covered nursing or therapy.",
    ],
    faqs: [
      { q: "The hospital gave us a list of agencies. Can we choose?", a: "Yes. The choice is yours, not the hospital’s. Tell the discharge planner which agency you want." },
      { q: "When should we call?", a: "As soon as someone mentions going home, even if the date isn’t set. It gives us time to line up equipment and people." },
    ],
  },
  {
    slug: "skilled-nursing",
    name: "Skilled nursing",
    situation: "The doctor says Dad needs a nurse at home",
    headline: "A nurse who comes to the house",
    summary: "Wound care, injections and close watching of a health problem, by a licensed nurse.",
    metaDescription: "Skilled nursing at home in Baltimore County: wound care, injections and regular checks by a licensed nurse, on a doctor’s order.",
    image: "nursing",
    what: [
      "Some care has to be done by a licensed nurse. Changing a surgical dressing is one example. Giving an injection is another. So is spotting that swollen ankles mean something more.",
      "Our nurses do that work at home. They follow a doctor’s order and tell the doctor how things are going.",
    ],
    helps: [
      "People with a wound that needs regular dressing changes",
      "People starting a new medicine that has to be watched or injected",
      "People living with heart failure, diabetes or COPD whose health has recently changed",
    ],
    visit: [
      { title: "Ask how the week went", text: "Sleep, food, pain and mood often show a problem before a reading does." },
      { title: "Take readings", text: "Blood pressure, heart rate, weight or blood sugar, depending on the plan." },
      { title: "Do the hands-on care", text: "Dressings, injections, catheter care or whatever the doctor has ordered." },
      { title: "Teach and report", text: "The nurse shows you what to do between visits and updates the doctor if anything has changed." },
    ],
    paid: [
      "Medicare may cover part-time nursing at home when a doctor orders it and leaving home is hard. If you qualify, you usually pay nothing for the visits.",
      "Private insurance often covers it too, but may need to approve the visits first.",
    ],
    faqs: [
      { q: "Do we need a doctor’s order?", a: "Yes, for skilled nursing. If you don’t have one, tell us the doctor’s name and we can ask for it." },
      { q: "Can a nurse stay all day?", a: "Usually not. Nursing visits are short and have a set purpose. If someone needs company or help for longer, an aide can cover those hours." },
    ],
  },
  {
    slug: "physical-therapy",
    name: "Physical therapy",
    situation: "She’s afraid of falling again",
    headline: "Get steady again, in your own hallway",
    summary: "Strength, balance and safe movement, practiced on your own stairs and floors.",
    metaDescription: "Physical therapy at home in Baltimore County: strength, balance and fall prevention, practiced on your own stairs and floors.",
    image: "therapy",
    what: [
      "After a fall, many people start to move less. That makes the next fall more likely.",
      "A physical therapist comes to the house and works on the things that matter there: your stairs, your bathtub, the step down to the porch. You practice where you’ll use it.",
    ],
    helps: [
      "People getting over a hip or knee replacement",
      "People who have fallen, or who hold on to furniture to get around",
      "People learning to use a walker or cane",
    ],
    visit: [
      { title: "Watch how you move", text: "Getting up from a chair, walking and turning tell the therapist where to start." },
      { title: "Practice", text: "Exercises for strength and balance, set at a level you can manage." },
      { title: "Work on the real thing", text: "Stairs, shower, bed or car. Whatever is hard right now." },
      { title: "Leave a short plan", text: "A few exercises for the days in between, written down in large print." },
    ],
    paid: [
      "Medicare may cover physical therapy at home when a doctor orders it and leaving home is hard.",
      "Many private plans cover it for a set number of visits. We can help you find out how many you have.",
    ],
    faqs: [
      { q: "Do we need special equipment?", a: "Usually no. Most exercises use a kitchen chair, a counter or the stairs." },
      { q: "What if Mom is too tired to do it?", a: "Tell the therapist. They can do less that day or change the time. A shorter visit still helps." },
    ],
  },
  {
    slug: "personal-care",
    name: "Personal care",
    situation: "Getting washed and dressed has become hard",
    headline: "Help with washing, dressing and getting around",
    summary: "An aide for the private, everyday things that are hard to ask family to do.",
    metaDescription: "Personal care at home in Baltimore County: an aide to help with bathing, dressing, meals and moving safely around the house.",
    image: "personal",
    what: [
      "Many parents would rather struggle in the shower than let a son or daughter help. An aide can make that easier on everyone.",
      "Aides help with bathing, dressing, using the toilet, eating and moving from bed to chair. They go at the person’s own pace and let them do what they still can.",
    ],
    helps: [
      "People who skip showers because the tub feels unsafe",
      "People with arthritis, Parkinson’s disease or weakness after a stroke",
      "Couples where one partner can no longer lift or steady the other",
    ],
    visit: [
      { title: "Start with hello", text: "The aide checks how the night went and what the day looks like." },
      { title: "Wash and dress", text: "In the order the person likes, with the door closed and the towel warm." },
      { title: "Breakfast and reminders", text: "A meal, a drink, and a reminder to take medicine that’s already been set out." },
      { title: "Leave things ready", text: "Walker in reach, phone charged, a note for the family about how it went." },
    ],
    paid: [
      "Medicare doesn’t pay for help with bathing and dressing if that is the only care someone needs. This surprises a lot of families.",
      "Long-term care insurance, Medicaid and VA benefits may cover it. Many families pay for some or all of it themselves.",
    ],
    faqs: [
      { q: "Can an aide give medicine?", a: "Aides can remind someone to take medicine. Rules on giving it are stricter, and depend on the person’s plan. We’ll explain what applies to you." },
      { q: "Will it be the same person each time?", a: `Families usually want this, and so do we. ${needs("how the agency schedules regular and backup caregivers", "You’ll have one regular caregiver and one backup you’ve already met.")}` },
    ],
  },
  {
    slug: "companion-care",
    name: "Companion care",
    situation: "Dad is alone too much since Mom died",
    headline: "Someone to share the day with",
    summary: "Conversation, meals, errands and rides, for people who are mostly well but too much alone.",
    metaDescription: "Companion care in Baltimore County: conversation, meals, errands and rides for older adults who spend too much time alone.",
    image: "companion",
    what: [
      "Some people don’t need a nurse. They need a reason to get dressed.",
      "A companion comes at set times to cook, play cards, take a walk, or drive to the barber. They also notice small changes, like unopened mail or an empty fridge, and tell you.",
    ],
    helps: [
      "Someone who lives alone and has stopped going out",
      "Someone who no longer drives",
      "Families who live far away and want a regular pair of eyes",
    ],
    visit: [
      { title: "Catch up", text: "Coffee and conversation come first. That’s the point of the visit." },
      { title: "Get something done", text: "Laundry, groceries, a pharmacy run or sorting the mail together." },
      { title: "Do something good", text: "A walk, a ball game, a recipe, a photo album. Whatever they enjoy." },
      { title: "Share a meal", text: "People tend to eat better with company, so we cook and sit down together." },
    ],
    paid: [
      "Medicare doesn’t cover companion care. Most families pay for it themselves.",
      "Some long-term care policies and VA programs help with it. It’s worth checking before you decide.",
    ],
    faqs: [
      { q: "Dad says he doesn’t want a stranger in the house. What do we do?", a: "Start small. One short visit for a clear job, like a ride or a home-cooked meal, is easier to accept than “care.”" },
      { q: "Do companions clean?", a: "They do light housekeeping, such as dishes, laundry and tidying. They don’t replace a cleaning service." },
    ],
  },
  {
    slug: "respite-care",
    name: "Respite care",
    situation: "I’m looking after my husband and I need a break",
    headline: "A break for the person doing the caring",
    summary: "We cover an afternoon, a weekend or a week, so you can rest without worrying.",
    metaDescription: "Respite care in Baltimore County: a caregiver covers an afternoon, a weekend or a week so family caregivers can rest.",
    image: "respite",
    what: [
      "If you care for someone at home, you may not have had a full night’s sleep or a day to yourself in months.",
      "Respite care gives you that time. A caregiver learns your routine first, then takes over for as long as you’ve planned. You don’t need a special reason to ask.",
    ],
    helps: [
      "Husbands, wives and adult children caring for someone every day",
      "Caregivers who have put off their own doctor’s visits",
      "Families with a wedding, a trip or a surgery coming up",
    ],
    visit: [
      { title: "Learn your routine", text: "You show us how you do things, from the pill box to the favorite chair." },
      { title: "Have a trial run", text: "We suggest a short visit while you’re still nearby, so the first day isn’t a shock." },
      { title: "Take over", text: "The caregiver keeps meals, rest and bedtime at their usual times." },
      { title: "Hand back", text: "You get a written note of what they ate, how they slept and anything that came up." },
    ],
    paid: [
      "Medicare doesn’t pay for ordinary respite care at home. It covers short respite stays only for people on its hospice benefit.",
      "Veterans enrolled in VA health care may be able to get up to 30 days of respite care a year. Long-term care insurance may also help.",
    ],
    faqs: [
      { q: "How much notice do you need?", a: needs("minimum notice for respite visits", "Three working days is best. In an emergency, call and we’ll do what we can.") },
      { q: "I feel guilty about leaving. Is that normal?", a: "Yes, and it’s very common. Being rested helps you keep caring for longer. Starting with two or three hours often makes it easier." },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
