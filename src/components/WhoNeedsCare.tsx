"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const choices = [
  { id: "parent", label: "My parent", text: "Start with what has changed at home. You don’t need to know what kind of care to ask for.",
    links: [["/services/after-a-hospital-stay", "They’re coming home from the hospital"], ["/services/personal-care", "They need help washing and dressing"], ["/services/companion-care", "They’re on their own too much"]] },
  { id: "spouse", label: "My spouse", text: "You may be doing most of it already. We can take on a part of it, or give you a break.",
    links: [["/services/respite-care", "I need some time off"], ["/services/personal-care", "I can’t manage the lifting any more"], ["/services/skilled-nursing", "The doctor wants a nurse to visit"]] },
  { id: "myself", label: "Myself", text: "You decide what you want help with, and what you’d rather keep doing on your own.",
    links: [["/services/physical-therapy", "I want to be steadier on my feet"], ["/services/personal-care", "Some mornings are hard"], ["/services/companion-care", "I’ve stopped driving"]] },
  { id: "patient", label: "A patient", text: "For discharge planners, doctors and social workers.",
    links: [["/professionals", "How to refer a patient"], ["/services/skilled-nursing", "Skilled nursing"], ["/services/physical-therapy", "Physical therapy"]] },
];

export function WhoNeedsCare() {
  const [touched, setTouched] = useState(false);
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Tabs defaultValue="parent" onValueChange={() => setTouched(true)}>
          <TabsList aria-labelledby="who">
            {choices.map((c) => <TabsTrigger key={c.id} value={c.id}>{c.label}</TabsTrigger>)}
          </TabsList>
          {choices.map((c) => (
            <TabsContent key={c.id} value={c.id} className="mt-6 min-h-[17.5rem] rounded-lg">
              <m.div initial={touched ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
                <p className="read text-lg">{c.text}</p>
                <ul className="mt-4 border-t border-white/30">
                  {c.links.map(([href, label]) => (
                    <li key={href} className="border-b border-white/30">
                      <Link href={href} className="flex min-h-14 items-center py-2 text-xl font-bold underline decoration-marigold decoration-2 underline-offset-[6px] hover:decoration-4">{label}</Link>
                    </li>
                  ))}
                </ul>
              </m.div>
            </TabsContent>
          ))}
        </Tabs>
      </MotionConfig>
    </LazyMotion>
  );
}
