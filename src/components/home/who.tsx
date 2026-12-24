"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Consultation } from "@/lib/consultation";

/** Who the visitor is asking about. Chosen in the care finder, then used across the homepage. It stays in the browser. */
export type Who = { label: string; name: string; careFor: Consultation["careFor"] };

const WhoContext = createContext<{ who: Who | null; setWho: (who: Who) => void }>({ who: null, setWho: () => {} });

export function WhoProvider({ children }: { children: ReactNode }) {
  const [who, setWho] = useState<Who | null>(null);
  return <WhoContext value={{ who, setWho }}>{children}</WhoContext>;
}

export const useWho = () => useContext(WhoContext);

export function WhoName() {
  return useWho().who?.name ?? "your parent";
}
