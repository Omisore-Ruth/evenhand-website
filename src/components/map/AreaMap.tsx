"use client";

import "leaflet/dist/leaflet.css";
import type { Circle, Map as LeafletMap, Marker } from "leaflet";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type Place = { slug: string; name: string; zips: string[]; center: [number, number]; radius: number };
type Live = { map: LeafletMap; pins: Record<string, Marker>; rings: Record<string, Circle> };

const pin = (on: boolean) => `<span class="pin${on ? " on" : ""}"><svg viewBox="0 0 48 58" aria-hidden="true"><path d="M24 56C12 40 4 33 4 21a20 20 0 0 1 40 0c0 12-8 19-20 35z"/><path class="roof" d="M13 22l11-10 11 10"/><path class="wall" d="M16 21v11h16V21"/></svg></span>`;

/** A live OpenStreetMap map with a ZIP code check. The list and the check still work if the map can't load. */
export function AreaMap({ places, focus, phone }: { places: Place[]; focus?: string; phone: string | null }) {
  const frame = useRef<HTMLDivElement>(null);
  const live = useRef<Live | null>(null);
  const [picked, setPicked] = useState(focus ?? "");
  const [ready, setReady] = useState(false);
  const [zip, setZip] = useState("");
  const [answer, setAnswer] = useState<{ ok: boolean; text: string } | null>(null);

  // Loads only when someone scrolls near it.
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    let gone = false;
    const near = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      const L = await import("leaflet");
      if (gone) return;
      const touch = matchMedia("(pointer: coarse)").matches;
      // One finger scrolls the page and two move the map. The wheel zooms only after a click.
      const map = L.map(el, { scrollWheelZoom: false, dragging: !touch, zoomControl: false });
      L.control.zoom({ position: "topright" }).addTo(map);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 17, minZoom: 9, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
      map.on("click", () => map.scrollWheelZoom.enable());
      map.on("mouseout", () => map.scrollWheelZoom.disable());
      const pins: Live["pins"] = {}, rings: Live["rings"] = {};
      for (const p of places) {
        rings[p.slug] = L.circle(p.center, { radius: p.radius, color: "#43243f", weight: 3, dashArray: "2 9", lineCap: "round", fillColor: "#f5b942", fillOpacity: 0.28 }).addTo(map).on("click", () => setPicked(p.slug));
        pins[p.slug] = L.marker(p.center, { title: p.name, alt: p.name, icon: L.divIcon({ html: pin(false), className: "", iconSize: [48, 58], iconAnchor: [24, 56] }) }).addTo(map).on("click", () => setPicked(p.slug));
      }
      map.fitBounds(L.latLngBounds(places.flatMap((p) => { const b = L.latLng(p.center).toBounds(p.radius * 2); return [b.getNorthEast(), b.getSouthWest()]; })), { padding: [16, 16] });
      live.current = { map, pins, rings };
      setReady(true);
    }, { rootMargin: "400px" });
    near.observe(el);
    return () => { gone = true; near.disconnect(); live.current?.map.remove(); live.current = null; };
  }, [places]);

  useEffect(() => {
    const l = live.current;
    if (!ready || !l) return;
    for (const p of places) {
      const on = p.slug === picked;
      l.pins[p.slug].getElement()?.querySelector(".pin")?.classList.toggle("on", on);
      l.pins[p.slug].setZIndexOffset(on ? 500 : 0);
      l.rings[p.slug].setStyle({ fillOpacity: on ? 0.22 : 0.28, weight: on ? 4 : 3 });
    }
    const place = places.find((p) => p.slug === picked);
    if (!place) return;
    const bounds = l.rings[picked].getBounds();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) l.map.fitBounds(bounds, { animate: false });
    else l.map.flyToBounds(bounds, { duration: 1.4, padding: [10, 10] });
  }, [picked, places, ready]);

  function check(e: FormEvent) {
    e.preventDefault();
    const code = zip.trim();
    if (!/^\d{5}$/.test(code)) return setAnswer({ ok: false, text: "Enter a 5-digit ZIP code." });
    const place = places.find((p) => p.zips.includes(code));
    if (place) setPicked(place.slug);
    setAnswer(place ? { ok: true, text: `Yes, ${code} is in our ${place.name} area.` } : { ok: false, text: `${code} isn’t on our usual list. Call${phone ? ` ${phone}` : " us"} and we’ll tell you plainly if we can get there.` });
  }

  return (
    <div className="overflow-hidden rounded-[30px] bg-white lg:grid lg:grid-cols-[23rem_1fr]">
      <div className="flex flex-col p-6 sm:p-8">
        <form onSubmit={check} noValidate>
          <label htmlFor="map-zip" className="font-heading text-h3 font-bold text-plum">Do we come to you?</label>
          <div className="mt-3 flex gap-2">
            <input id="map-zip" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="ZIP code" value={zip} onChange={(e) => { setZip(e.target.value.replace(/\D/g, "")); setAnswer(null); }} aria-describedby="map-answer" className="h-13 w-full min-w-0 rounded-lg border-2 border-ink/60 bg-white px-4 text-lg" />
            <Button type="submit">Check</Button>
          </div>
          <p id="map-answer" role="status" className={cn("mt-3 min-h-[4.8rem] text-base", answer && "rounded-lg p-3.5 font-bold", answer && (answer.ok ? "bg-leaf text-white" : "bg-rose text-ink"))}>{answer?.text ?? "Type a ZIP code, or pick a town below."}</p>
        </form>
        <ul className="mt-3">
          {places.map((p) => (
            <li key={p.slug} className={cn("flex items-center gap-2 border-t border-line", p.slug === picked && "bg-marigold/25")}>
              <button type="button" aria-pressed={p.slug === picked} onClick={() => setPicked(p.slug)} className="min-h-16 flex-1 cursor-pointer px-3 py-2 text-left">
                <span className="block text-lg leading-tight font-bold text-plum">{p.name}</span>
                <span className="block text-base">{p.zips.join(", ")}</span>
              </button>
              {p.slug !== focus && <Link href={`/areas/${p.slug}`} className="inline-flex min-h-11 items-center px-3 text-base font-bold text-plum underline underline-offset-4">Details<span className="sr-only"> about {p.name}</span></Link>}
            </li>
          ))}
        </ul>
      </div>
      <div ref={frame} role="region" aria-label="Map of the towns we serve" className="areamap isolate h-[24rem] bg-[#dfe8d8] lg:h-auto lg:min-h-[35rem]" />
    </div>
  );
}
