import { needs } from "@/lib/needs";

export type Location = {
  slug: string;
  name: string;
  zips: string[];
  /** Middle of the town and a rough reach in meters, for the map. Not an exact boundary. */
  center: [number, number];
  radius: number;
  metaDescription: string;
  intro: string[];
  homes: string;
  hospitals: { name: string; note: string }[];
  /** Checked against baltimorecountymd.gov listings. Recheck before launch. */
  seniorCenter: { name: string; address: string; note: string };
  confirm: string;
};

export const locations: Location[] = [
  {
    slug: "towson",
    name: "Towson",
    zips: ["21204", "21286"],
    center: [39.4015, -76.6019], radius: 4000,
    metaDescription: "Home care in Towson, MD: nursing, therapy and daily help near GBMC and St. Joseph, for homes in 21204 and 21286.",
    intro: [
      "Towson has two general hospitals, so a parent’s ride home may be a short one. Getting the house ready is the longer job.",
      "If your parent is at GBMC or St. Joseph now, call before they leave. We can plan the first visit around the ride home.",
    ],
    homes: "Homes here range from older two-story houses with bedrooms and the only full bath upstairs, to apartments and condos near York Road. At the first visit we look at stairs, elevators and parking, so helpers arrive on time and nobody carries groceries further than they should.",
    hospitals: [
      { name: "Greater Baltimore Medical Center (GBMC)", note: "6701 North Charles Street" },
      { name: "University of Maryland St. Joseph Medical Center", note: "7601 Osler Drive" },
    ],
    seniorCenter: { name: "Bykota Senior Center", address: "611 Central Avenue, Towson", note: "The county’s Maryland Access Point office is in the same building. Staff there can explain public programs for older adults." },
    confirm: needs("confirm Towson is served, and which ZIP codes", ""),
  },
  {
    slug: "catonsville",
    name: "Catonsville",
    zips: ["21228"],
    center: [39.2721, -76.7319], radius: 3900,
    metaDescription: "Home care in Catonsville, MD 21228: nursing, therapy and daily help at home on the southwest side of Baltimore County.",
    intro: [
      "Catonsville has no general hospital of its own. St. Agnes is close by, just over the city line, and others are a drive around the Beltway.",
      "That makes a clear plan for the trip home, and for follow-up visits, more useful than usual.",
    ],
    homes: "Many houses here are old and large, with front steps, narrow stairs and bathrooms on the second floor. We often start by finding a way to live mostly on one level for the first few weeks.",
    hospitals: [
      { name: "St. Agnes Hospital", note: "900 Caton Avenue, in Baltimore City" },
    ],
    seniorCenter: { name: "Catonsville Senior Center", address: "501 North Rolling Road, Catonsville", note: "A good first outing with a companion for someone who has stopped leaving the house." },
    confirm: needs("confirm Catonsville is served, and which ZIP codes", ""),
  },
  {
    slug: "cockeysville-timonium",
    name: "Cockeysville and Timonium",
    zips: ["21030", "21093"],
    center: [39.4605, -76.6341], radius: 5000,
    metaDescription: "Home care in Cockeysville and Timonium, MD: nursing, therapy and daily help along the York Road corridor, 21030 and 21093.",
    intro: [
      "Life here runs along York Road and I-83. For someone who has stopped driving, that can mean the shops are close and still out of reach.",
      "Rides, errands and company can matter as much as nursing.",
    ],
    homes: "There are split-level houses with short flights of stairs between every room, as well as apartments and communities for older adults. Split-levels need more planning than they seem to, because there is often no bathroom on the main floor.",
    hospitals: [
      { name: "University of Maryland St. Joseph Medical Center", note: "In Towson, to the south" },
      { name: "Greater Baltimore Medical Center (GBMC)", note: "In Towson, to the south" },
    ],
    seniorCenter: { name: "Cockeysville Senior Center", address: "10535 York Road, Cockeysville", note: "Classes, lunches and company, on the main road through town." },
    confirm: needs("confirm Cockeysville and Timonium are served, and which ZIP codes", ""),
  },
  {
    slug: "dundalk",
    name: "Dundalk",
    zips: ["21222"],
    center: [39.2607, -76.5005], radius: 3900,
    metaDescription: "Home care in Dundalk, MD 21222: nursing, therapy and daily help for older adults and family caregivers in southeast Baltimore County.",
    intro: [
      "If you live a few doors down from a parent in Dundalk, you may already be the cook, the driver and the night shift.",
      "We can take on the parts that are hardest to do alone, such as mornings, nights or lifting, and leave the rest with you.",
    ],
    homes: "Many homes are brick rowhouses with a few steps up to the front door and one bathroom at the top of the stairs. A rail, a shower chair and a clear path to the bathroom often help a great deal.",
    hospitals: [
      { name: "MedStar Franklin Square Medical Center", note: "9000 Franklin Square Drive, to the north" },
    ],
    seniorCenter: { name: "Ateaze Senior Center", address: "7401 Holabird Avenue, Dundalk", note: "The county also runs the Fleming Senior Center on Main Street in Dundalk." },
    confirm: needs("confirm Dundalk is served, and which ZIP codes", ""),
  },
];

/** What the map needs, without the page copy. */
export const places = locations.map(({ slug, name, zips, center, radius }) => ({ slug, name, zips, center, radius }));

export function getLocation(slug: string) {
  return locations.find((l) => l.slug === slug);
}
