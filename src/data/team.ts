import { needs } from "@/lib/needs";

export type TeamMember = { role: string; does: string; name: string; bio: string };

// The roles families ask about most. Add real people only, with their consent.
export const team: TeamMember[] = [
  { role: "Agency director", does: "Runs the agency and answers for the quality of its care.", name: needs("director’s name", "Name goes here"), bio: needs("short bio and photo", "A few lines about their background, with a photo.") },
  { role: "Director of nursing", does: "Leads the nurses and signs off on care plans.", name: needs("name and license", "Name and license go here"), bio: needs("short bio and photo", "A few lines about their background, with a photo.") },
  { role: "Care coordinator", does: "Answers your call, matches caregivers and handles schedule changes.", name: needs("coordinator’s name", "Name goes here"), bio: needs("short bio and photo", "A few lines about their background, with a photo.") },
];
