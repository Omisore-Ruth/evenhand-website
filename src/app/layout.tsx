import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Gabarito } from "next/font/google";
import { PRELOAD_SCRIPT, Preloader } from "@/components/Preloader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StickyBar } from "@/components/StickyBar";
import { site } from "@/config/site";
import "./globals.css";

const display = Gabarito({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  robots: site.draft ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#f5b942" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: PRELOAD_SCRIPT }} /></head>
      <body>
        <Preloader />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4 focus:font-bold">Skip to main content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="focus:outline-none">{children}</main>
        <SiteFooter />
        <StickyBar />
      </body>
    </html>
  );
}
