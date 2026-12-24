import Image from "next/image";
import { images, type ImageId } from "@/data/images";
import { cn } from "@/lib/utils";

/** `className` sets the frame's shape. The photo or placeholder fills it. */
export function Photo({ id, className, sizes, priority = false }: { id: ImageId; className?: string; sizes: string; priority?: boolean }) {
  const image = images[id];
  if (image.file) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image src={`/images/${image.file}`} alt={image.alt} fill sizes={sizes} preload={priority} className="object-cover" />
      </div>
    );
  }
  return (
    <div className={cn("flex items-end bg-photo", className)}>
      <p className="max-w-[34rem] p-5 text-base text-ink sm:p-7">
        <strong className="block">Photo needed: {id}</strong>
        {image.brief}
      </p>
    </div>
  );
}
