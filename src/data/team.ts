import { demo, needs } from "@/lib/needs";

export type TeamMember = { role: string; does: string; name: string; bio: string; art: string | null; hello: string };

/** Drawn people stand in for the sample team only. A real team needs real photos. */
const sample = (art: string) => (demo ? art : null);

// The roles families ask about most. Add real people only, with their consent.
export const team: TeamMember[] = [
  { role: "Agency director", does: "Runs the agency and answers for the quality of its care.", name: needs("director’s name", "Renee Walker"), bio: needs("short bio and photo", "A former discharge nurse. Still does the first visit when a family asks for her."), art: sample("renee"), hello: "Come in!" },
  { role: "Director of nursing", does: "Leads the nurses and signs off on care plans.", name: needs("name and license", "Daniel Osei, RN"), bio: needs("short bio and photo", "Twenty years in home nursing. Reads every care plan before it starts."), art: sample("daniel"), hello: "Hello there" },
  { role: "Care coordinator", does: "Answers your call, matches caregivers and handles schedule changes.", name: needs("coordinator’s name", "Marisol Vega"), bio: needs("short bio and photo", "Looked after her own grandfather at home. Probably the voice you’ll hear first."), art: sample("marisol"), hello: "Hi, it’s Marisol" },
];
