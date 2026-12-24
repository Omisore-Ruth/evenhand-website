/** Shows text, with any missing client fact highlighted so nobody can overlook it. */
export function Copy({ children }: { children: string }) {
  return children.split(/(\[NEEDS CLIENT INFO: [^\]]+\])/).map((part, i) =>
    part.startsWith("[NEEDS CLIENT INFO") ? (
      <mark key={i} data-needs className="box-decoration-clone rounded-sm bg-[#fdeec9] px-1.5 py-0.5 font-sans text-base font-normal tracking-normal text-ink">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}
