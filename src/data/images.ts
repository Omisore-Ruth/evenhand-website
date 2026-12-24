/**
 * Every photo on the site. To add one:
 *   1. Save it in /public/images.
 *   2. Set `file` to its name, and fill in `source` and `licence`.
 *   3. Rewrite `alt` to describe the photo you actually chose.
 * Until then the page shows a drawing. The `brief` describes the photo to look for.
 */
export type SiteImage = {
  file: string | null;
  source: string | null;
  licence: string | null;
  width: number;
  height: number;
  alt: string;
  brief: string;
};

const photo = (width: number, height: number, alt: string, brief: string): SiteImage => ({
  file: null, source: null, licence: null, width, height, alt, brief,
});

export const images = {
  hero: photo(1200, 1500, "A caregiver and an older woman talking over tea at a kitchen table",
    "A caregiver in everyday clothes and an older woman, faces visible, talking at a real kitchen table. Window light from one side. Upright crop, both people in the middle third."),
  situations: photo(900, 1200, "An older man making lunch while his caregiver sets the table",
    "An older man doing something for himself, such as making a sandwich, with a caregiver nearby but not taking over. Upright crop."),
  screening: photo(2000, 1000, "A caregiver greeting an older couple at their front door",
    "Wide shot from inside a hallway. A caregiver arrives and an older couple greets them at the door. Daylight, ordinary home, all faces visible."),
  assessment: photo(1400, 1050, "A nurse and an adult daughter going through paperwork with an older man in his living room",
    "A nurse in plain clothes, an adult daughter and her father sitting together with a notepad. Living room, natural light. Papers not readable."),
  nursing: photo(1600, 1000, "A nurse talking with an older woman in an armchair at home",
    "A home nurse sitting at eye level with an older woman in her own armchair. No lab coat or stethoscope."),
  therapy: photo(1600, 1000, "A physical therapist walking beside an older man in his hallway",
    "An older man walking with a cane or walker down his own hallway, a therapist close beside him. Both faces visible."),
  personal: photo(1600, 1000, "A caregiver helping an older man put on his cardigan",
    "A caregiver helping an older man with a cardigan or shoes in a bedroom or hallway. Relaxed and dignified. Not a bathroom."),
  companion: photo(1600, 1000, "An older woman and her companion caregiver playing cards at a table",
    "An older woman and a caregiver mid-conversation over cards, a puzzle or a garden job. Laughter is fine, posing is not."),
  respite: photo(1600, 1000, "A woman leaving the house while a caregiver sits with her husband",
    "A spouse or adult child heading out with a bag, looking at ease, while a caregiver sits with their relative in the background."),
  hospital: photo(1600, 1000, "An adult son helping his mother through the front door after a hospital stay",
    "An adult son and his mother arriving home with an overnight bag. Front step or hallway, daylight."),
  payment: photo(1400, 1050, "An older couple looking over a bill together at their kitchen table",
    "An older couple with paperwork and coffee at a kitchen table. Focused, not worried. Papers not readable."),
  about: photo(2000, 1000, "The care team talking together in their office",
    "The agency's real team, in their real office or a client's street. Please don't use a stock photo here."),
  careers: photo(1600, 1000, "A caregiver on her way to a client's home on a residential street",
    "One of the agency's own caregivers, outdoors in a local neighborhood, on the way to a visit."),
} satisfies Record<string, SiteImage>;

export type ImageId = keyof typeof images;
