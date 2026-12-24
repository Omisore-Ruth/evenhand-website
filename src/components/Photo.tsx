import Image from "next/image";
import { images, type ImageId } from "@/data/images";
import { cn } from "@/lib/utils";

/** A real photo, once src/data/images.ts names one. Until then the page's drawn scene does the job. */
export function Photo({ id, className, sizes, priority = false }: { id: ImageId; className?: string; sizes: string; priority?: boolean }) {
  const image = images[id];
  if (!image.file) return null;
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image src={`/images/${image.file}`} alt={image.alt} fill sizes={sizes} preload={priority} className="object-cover" />
    </div>
  );
}
