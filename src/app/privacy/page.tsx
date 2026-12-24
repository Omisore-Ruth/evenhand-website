import type { Metadata } from "next";
import { Copy } from "@/components/Copy";
import { LegalPage } from "@/components/LegalPage";
import { needs } from "@/lib/needs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("Privacy policy (draft)", "What this website collects, what it doesn’t, and who to ask. Draft for legal review.", "/privacy");

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" name="Privacy" href="/privacy">
      <h2>What this page covers</h2>
      <p>This page is about the website only. If you become a client, you’ll get a separate Notice of Privacy Practices about your health information.</p>
      <p><Copy>{needs("link to the Notice of Privacy Practices")}</Copy></p>
      <h2>What we ask for</h2>
      <p>The consultation form asks for your name, phone number, email if you choose to give it, ZIP code, who the care is for, and the best time to call. Please don’t include medical details.</p>
      <p>The job application asks for your name, mobile number, ZIP code, the job you want, when you can work, any license or certificate, and whether to call or text.</p>
      <h2>Where it goes</h2>
      <p>These forms aren’t connected yet. Nothing typed into them is saved or passed on.</p>
      <p><Copy>{needs("form and hiring providers, how long requests and applications are kept, and who can see them")}</Copy></p>
      <h2>Tracking</h2>
      <p>We don’t use ad trackers, visitor analytics or tools that record what you do on the page. The company that hosts the site may keep basic technical logs, such as IP addresses, to run it safely.</p>
      <p>Our map comes from OpenStreetMap. When you scroll to it, your browser asks their servers for the map pictures, so they can see your IP address. The ZIP code you type into the map stays on your device.</p>
      <h2>Questions, or to have your details removed</h2>
      <p><Copy>{needs("privacy contact name, phone and email")}</Copy></p>
    </LegalPage>
  );
}
