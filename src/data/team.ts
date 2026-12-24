import { needs } from "@/lib/needs";

export type TeamMember = { role: string; does: string; name: string; bio: string };

// The roles families ask about most. Add real people only, with their consent.
export const team: TeamMember[] = [
  { role: "Agency director", does: "Runs the agency and answers for the quality of its care.", name: needs("director’s name", "Renee Walker"), bio: needs("short bio and photo", "A former discharge nurse. Still does the first visit when a family asks for her.") },
  { role: "Director of nursing", does: "Leads the nurses and signs off on care plans.", name: needs("name and license", "Daniel Osei, RN"), bio: needs("short bio and photo", "Twenty years in home nursing. Reads every care plan before it starts.") },
  { role: "Care coordinator", does: "Answers your call, matches caregivers and handles schedule changes.", name: needs("coordinator’s name", "Marisol Vega"), bio: needs("short bio and photo", "Looked after her own grandfather at home. Probably the voice you’ll hear first.") },
];
