import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { Brand } from "@/components/Brand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileBar } from "@/components/MobileBar";
import { nav } from "@/lib/nav";
import { siteGraph } from "@/lib/schema";
import { site, SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const body = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: site.name, formatDetection: { telephone: false }, verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined, other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined } };
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="sr-only z-50 bg-ink px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <section aria-label="Office hours and email" className="hidden bg-ink text-[0.93rem] text-white/85 lg:block">
          <div className="wrap flex h-9 items-center justify-between">
            <p>Cleaning Bay Area homes and buildings since 1994</p>
            <p>{site.hours}<span className="px-3 text-white/50" aria-hidden="true">|</span><a className="hover:text-white hover:underline" href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
        </section>
        <Header nav={nav} phone={site.phone} phoneHref={site.phoneHref} brand={<Brand />} />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <MobileBar />
        <Analytics />
        <JsonLd data={siteGraph} />
      </body>
    </html>
  );
}
