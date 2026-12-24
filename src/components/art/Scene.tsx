import Image from "next/image";

/** Pictures of the site's own characters. Made in tools/studio. Sizes are the real pixel sizes. */
export const scenes = {
  team: [928, 660],
  services: [854, 748],
  hospital: [912, 709],
  nursing: [958, 676],
  therapy: [894, 686],
  personal: [958, 721],
  companion: [960, 723],
  respite: [958, 724],
  call: [1015, 742],
  plan: [960, 664],
  pay: [960, 685],
  careers: [948, 742],
  refer: [863, 703],
  town: [1064, 662],
} as const;
export type SceneId = keyof typeof scenes;

export function Scene({ id, alt = "", className, priority = false, sizes = "(min-width: 1024px) 46vw, 92vw" }: { id: SceneId; alt?: string; className?: string; priority?: boolean; sizes?: string }) {
  const [width, height] = scenes[id];
  return <Image src={`/art/${id}.webp`} alt={alt} width={width} height={height} sizes={sizes} preload={priority} className={className} />;
}
