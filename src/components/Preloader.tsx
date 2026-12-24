import { site } from "@/config/site";
import { Mark } from "./Mark";

/** Runs before the first paint. Skips the opening screen on repeat pages and for people who ask for less motion. */
export const PRELOAD_SCRIPT = `try{if(!sessionStorage.eh&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("pl");sessionStorage.eh="1"}}catch(e){}`;

/** Pure CSS, so it always leaves by itself and never blocks a tap. */
export function Preloader() {
  return <div id="pre" aria-hidden="true"><Mark /><b>{site.shortName}</b></div>;
}
