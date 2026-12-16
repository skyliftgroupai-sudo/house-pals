"use client";

import { useEffect, useSyncExternalStore } from "react";
import { captureAttribution, track } from "@/lib/track";

const GTM = process.env.NEXT_PUBLIC_GTM_ID;
const GA4 = process.env.NEXT_PUBLIC_GA4_ID;
const CLARITY = process.env.NEXT_PUBLIC_CLARITY_ID;
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const configured = Boolean(GTM || GA4 || CLARITY || PIXEL);
const KEY = "hp-consent";

const subscribe = (cb: () => void) => { window.addEventListener("hp-consent", cb); return () => window.removeEventListener("hp-consent", cb); };
const read = () => { try { return localStorage.getItem(KEY) ?? ((navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl ? "denied" : "unset"); } catch { return "denied"; } };

function add(src: string) { const s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s); }

function load() {
  type Q = ((...a: unknown[]) => void) & { q?: unknown[] };
  const w = window as unknown as { dataLayer: unknown[]; clarity?: Q; fbq?: Q & { loaded?: boolean; version?: string; queue?: unknown[]; push?: unknown; callMethod?: (...a: unknown[]) => void }; hpLoaded?: boolean };
  if (w.hpLoaded) return;
  w.hpLoaded = true;
  w.dataLayer = w.dataLayer || [];
  // GTM owns GA4 and Google Ads when present, so the same conversion is never sent twice.
  if (GTM) { w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" }); add(`https://www.googletagmanager.com/gtm.js?id=${GTM}`); }
  else if (GA4) {
    const gtag = function () { w.dataLayer.push(arguments); } as (...a: unknown[]) => void; // eslint-disable-line prefer-rest-params
    (window as unknown as { gtag: typeof gtag }).gtag = gtag;
    gtag("js", new Date()); gtag("config", GA4); add(`https://www.googletagmanager.com/gtag/js?id=${GA4}`);
  }
  if (CLARITY) { const c: Q = (...a) => { (c.q = c.q || []).push(a); }; w.clarity = c; add(`https://www.clarity.ms/tag/${CLARITY}`); }
  if (PIXEL) {
    const f = ((...a: unknown[]) => { if (f.callMethod) f.callMethod(...a); else f.queue!.push(a); }) as NonNullable<typeof w.fbq>;
    f.queue = []; f.loaded = true; f.version = "2.0"; f.push = f; w.fbq = f;
    f("init", PIXEL); f("track", "PageView"); add("https://connect.facebook.net/en_US/fbevents.js");
  }
}

export function Analytics() {
  const consent = useSyncExternalStore(subscribe, read, () => "server");

  useEffect(() => {
    captureAttribution();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("phone_click", { page: location.pathname });
      else if (href.startsWith("mailto:")) track("email_click", { page: location.pathname });
      else if (a.dataset.cta) track("quote_button_click", { cta: a.dataset.cta, page: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => { if (configured && consent === "granted") load(); }, [consent]);

  if (!configured || consent !== "unset") return null;
  const choose = (v: string) => { try { localStorage.setItem(KEY, v); } catch {} window.dispatchEvent(new Event("hp-consent")); };
  return (
    <section aria-label="Cookie choices" className="fixed inset-x-3 bottom-20 z-50 rounded-card border border-ink bg-white p-5 md:bottom-4 md:left-4 md:right-auto md:max-w-md">
      <p className="text-[1rem]">May we use analytics cookies to see how people use this site? It works the same either way. <a className="link" href="/privacy-policy/">Privacy policy</a></p>
      <div className="mt-4 flex gap-3">
        <button type="button" className="btn-line !py-2.5" onClick={() => choose("denied")}>No thanks</button>
        <button type="button" className="btn-line !py-2.5" onClick={() => choose("granted")}>Allow</button>
      </div>
    </section>
  );
}
