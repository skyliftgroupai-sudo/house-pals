/** Browser-only helpers. Events go to window.dataLayer; nothing leaves the page unless a tag is configured and consent was given. */
type Params = Record<string, string | number | undefined>;

export function track(event: string, params: Params = {}) {
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
  if (w.gtag) w.gtag("event", event, params);
  else (w.dataLayer = w.dataLayer || []).push({ event, ...params });
}

/** Conversions fire once per lead id, even if the thank-you page is reloaded. */
export function trackOnce(id: string, event: string, params: Params = {}) {
  const key = `hp-sent-${event}-${id}`;
  try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, "1"); } catch {}
  track(event, params);
}

export const ATTR_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "fbclid", "msclkid"] as const;

/** First touch of the session wins, so a later internal navigation can't erase the campaign. */
export function captureAttribution() {
  try {
    if (sessionStorage.getItem("hp-attr")) return;
    const q = new URLSearchParams(location.search);
    const data: Record<string, string> = { landing_page: location.pathname };
    for (const k of ATTR_KEYS) { const v = q.get(k); if (v) data[k] = v.slice(0, 200); }
    if (document.referrer && !document.referrer.startsWith(location.origin)) data.referrer = document.referrer.slice(0, 300);
    sessionStorage.setItem("hp-attr", JSON.stringify(data));
  } catch {}
}
export function getAttribution(): Record<string, string> {
  try { return JSON.parse(sessionStorage.getItem("hp-attr") || "{}"); } catch { return {}; }
}
