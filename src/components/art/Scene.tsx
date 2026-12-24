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

/** `height` is the tallest it may get, in rem. The space is reserved up front, so nothing jumps when it loads. */
export function Scene({ id, height, alt = "", className, priority = false, sizes = "(min-width: 1024px) 46vw, 92vw" }: { id: SceneId; height: number; alt?: string; className?: string; priority?: boolean; sizes?: string }) {
  const [w, h] = scenes[id];
  return <Image src={`/art/${id}.webp`} alt={alt} width={w} height={h} sizes={sizes} preload={priority} fetchPriority={priority ? "high" : undefined} style={{ width: `min(100%, ${((height * w) / h).toFixed(2)}rem)`, height: "auto", aspectRatio: `${w} / ${h}` }} className={className} />;
}
