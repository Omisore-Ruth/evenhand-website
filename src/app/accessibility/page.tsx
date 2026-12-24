import type { Metadata } from "next";
import { Copy } from "@/components/Copy";
import { LegalPage } from "@/components/LegalPage";
import { needs } from "@/lib/needs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Accessibility statement (draft)", "How this website is built to work for everyone, and how to tell us when it doesn’t. Draft for review.", "/accessibility");

export default function Accessibility() {
  return (
    <LegalPage title="Accessibility statement" name="Accessibility" href="/accessibility">
      <h2>What we aim for</h2>
      <p>We want everyone to be able to use this site, including people who use a screen reader, a keyboard, or large text. We’re aiming for level AA of the Web Content Accessibility Guidelines (WCAG) 2.2.</p>
      <h2>What we’ve done</h2>
      <ul className="plain-list">
        <li>Large text in a typeface made for people with low vision</li>
        <li>Strong contrast between text and background</li>
        <li>Buttons and links that are easy to tap</li>
        <li>Pages that work with a keyboard alone</li>
        <li>Less movement if your device is set to reduce motion</li>
      </ul>
      <h2>What still needs checking</h2>
      <p>The site has had automated checks. It hasn’t yet been tested by people with disabilities or by an outside expert.</p>
      <p><Copy>{needs("date and result of an independent accessibility review")}</Copy></p>
      <h2>Tell us about a problem</h2>
      <p>If something doesn’t work for you, tell us which page and what happened. We can also give you the information by phone.</p>
      <p><Copy>{needs("accessibility contact and reply time")}</Copy></p>
    </LegalPage>
  );
}
