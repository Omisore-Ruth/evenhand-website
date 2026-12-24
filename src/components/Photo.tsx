import Image from "next/image";
import { DoorPanel, Doorway } from "@/components/art/DoorArt";
import { RoomScene } from "@/components/art/RoomScene";
import { TableScene } from "@/components/art/TableScene";
import { images, type ImageId } from "@/data/images";
import { cn } from "@/lib/utils";

/** The drawing each page shows until it has a real photo. A number is a moment in the room, from 0 to 4. */
const drawings: Record<ImageId, number | "table" | "door"> = {
  hero: "table", situations: 3, screening: "door", assessment: 4, nursing: 2, therapy: "table", personal: 1,
  companion: 3, respite: "door", hospital: 0, payment: "table", about: "door", careers: "door",
};

function Drawing({ id }: { id: ImageId }) {
  const d = drawings[id];
  if (d === "table") return <div className="flex h-full items-end justify-center bg-rose px-6 py-6"><TableScene /></div>;
  if (d === "door") {
    return (
      <div className="flex h-full items-end justify-center bg-mist pt-8">
        <div className="relative aspect-[36/52] h-full [perspective-origin:50%_100%] [perspective:1300px] [&>svg]:absolute [&>svg]:inset-0">
          <Doorway />
          <div className="absolute inset-x-[7%] top-[5%] bottom-0 origin-left [transform:rotateY(-74deg)] overflow-hidden rounded-t-[10px] bg-leaf"><DoorPanel /></div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full justify-center bg-[linear-gradient(var(--color-wall)_84.6%,var(--color-floor)_84.6%)]">
      <div className="aspect-[720/470] h-full max-w-full"><RoomScene step={d} /></div>
    </div>
  );
}

/** `className` sets the frame's shape. Without a photo, the page shows one of the site's own drawings. */
export function Photo({ id, className, sizes, priority = false }: { id: ImageId; className?: string; sizes: string; priority?: boolean }) {
  const image = images[id];
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {image.file ? (
        <Image src={`/images/${image.file}`} alt={image.alt} fill sizes={sizes} preload={priority} className="object-cover" />
      ) : (
        <div aria-hidden="true" className="absolute inset-0"><Drawing id={id} /></div>
      )}
    </div>
  );
}
