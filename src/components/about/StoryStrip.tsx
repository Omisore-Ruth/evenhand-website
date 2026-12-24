import Image from "next/image";

const panels = [
  { id: "story-1", alt: "Renee, holding a clipboard, looks worried as an older woman waits on a hospital bed with her bag packed.", says: "Who’s at home to help you?", who: "Renee, discharge nurse", caption: "Renee Walker sent people home from the hospital for years.", tilt: "-rotate-2" },
  { id: "story-2", alt: "The same woman sits alone in a dark living room, her bag still packed on the floor.", says: "Nobody. I’ll manage.", who: "Too many of her patients", caption: "A week later, too many of them were back.", tilt: "rotate-1" },
  { id: "story-3", alt: "Renee and the woman laugh over tea at a sunny kitchen table.", says: "So I went to them.", who: "Renee, 2014", caption: "So she started Evenhand, for the weeks after the hospital.", tilt: "-rotate-1" },
];

/** The agency's story as a comic strip. Sample story: a real client's page shows their own words instead. */
export function StoryStrip() {
  return (
    <ol className="grid gap-9 md:grid-cols-3 md:gap-6">
      {panels.map((p) => (
        <li key={p.id} className={`flex flex-col ${p.tilt} border-4 border-plum-deep bg-white transition-transform duration-500 ease-(--spring) hover:rotate-0`}>
          <div className="relative">
            <Image src={`/art/${p.id}.webp`} alt={p.alt} width={960} height={800} sizes="(min-width: 768px) 31vw, 92vw" className="h-auto w-full" />
            <p className="absolute top-3 left-3 max-w-[72%] rounded-[22px] border-3 border-plum-deep bg-white px-4 py-2 text-lg leading-snug font-bold text-plum"><span className="sr-only">{p.who}: </span>“{p.says}”</p>
          </div>
          <p className="grow border-t-4 border-plum-deep bg-marigold px-4 py-3.5 leading-snug font-bold text-plum-deep">{p.caption}</p>
        </li>
      ))}
    </ol>
  );
}
