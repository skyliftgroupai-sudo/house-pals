import { NextResponse, type NextRequest } from "next/server";
import { deliverLead, leadDeliveryReady } from "@/lib/ghl";
import { validateLead, type LeadKind } from "@/lib/lead";
import { site, SITE_URL } from "@/lib/site";
import { ATTR_KEYS } from "@/lib/track";

export const runtime = "nodejs";

/**
 * Best-effort, per server instance. Add a Vercel Firewall rate-limit rule on /api/leads/
 * for a limit shared by all instances (docs/INTEGRATIONS.md).
 */
const WINDOW = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
const done = new Map<string, number>();

function limited(ip: string, now: number) {
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

async function human(token: unknown, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (typeof token !== "string" || !token) return false;
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: new URLSearchParams({ secret, response: token, remoteip: ip }), signal: AbortSignal.timeout(6000) });
    return (await r.json()).success === true;
  } catch { return false; }
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: NextRequest) {
  const json = req.headers.get("content-type")?.includes("application/json") ?? false;
  const fail = (status: number, message: string, errors?: Record<string, string>) => {
    if (json) return NextResponse.json({ ok: false, message, errors }, { status });
    const list = errors ? `<ul>${Object.values(errors).map((e) => `<li>${esc(e)}</li>`).join("")}</ul>` : "";
    return new NextResponse(`<!doctype html><html lang="en-US"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Request not sent | House Pals</title><body style="font:18px/1.6 system-ui;max-width:34rem;margin:4rem auto;padding:0 1.25rem"><h1>Your request wasn’t sent</h1><p>${esc(message)}</p>${list}<p><a href="/request-a-quote/">Go back to the form</a> or call <a href="${site.phoneHref}">${site.phone}</a>.</p></body></html>`, { status, headers: { "Content-Type": "text/html; charset=utf-8" } });
  };

  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") return fail(403, "Please send the form from our website.");
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return fail(413, "That message is too long.");

  let raw: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 20_000) return fail(413, "That message is too long.");
    raw = json ? JSON.parse(text) : Object.fromEntries(new URLSearchParams(text));
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("shape");
  } catch { return fail(400, "We couldn’t read that request."); }

  const kind: LeadKind = raw.kind === "commercial" ? "commercial" : "residential";
  const success = () => (json ? NextResponse.json({ ok: true }) : NextResponse.redirect(new URL(`/thank-you/?type=${kind}`, req.nextUrl.origin), 303));

  if (raw.website_url) return success(); // honeypot: accept quietly, send nothing

  const { values, errors } = validateLead(kind, raw);
  if (Object.keys(errors).length) return fail(422, "Please check your answers.", errors);

  const now = Date.now();
  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (limited(ip, now)) return fail(429, "Too many requests from this connection. Please call us instead.");
  if (!(await human(raw["cf-turnstile-response"], ip))) return fail(403, "The spam check didn’t pass. Please try again.");

  // The same answers sent twice within ten minutes count as one lead
  for (const [k, t] of done) if (now - t > WINDOW) done.delete(k);
  const key = `${kind}|${JSON.stringify(values)}`;
  const id = typeof raw.leadId === "string" && /^[0-9a-f-]{36}$/i.test(raw.leadId) ? raw.leadId : crypto.randomUUID();
  if (done.has(key) || done.has(id)) return success();

  if (!leadDeliveryReady()) {
    console.error("[leads] No CRM destination is configured. Set GHL_WEBHOOK_URL, or GHL_PRIVATE_TOKEN and GHL_LOCATION_ID.");
    return fail(503, "Online requests aren’t switched on yet.");
  }

  const attr = (raw.attribution && typeof raw.attribution === "object" ? raw.attribution : {}) as Record<string, unknown>;
  const attribution = Object.fromEntries([...ATTR_KEYS, "landing_page", "referrer"].flatMap((k) => (typeof attr[k] === "string" && attr[k] ? [[k, (attr[k] as string).slice(0, 300)]] : [])));

  done.set(key, now); done.set(id, now);
  try {
    await deliverLead({ id, kind, values, attribution, page: `${SITE_URL}/request-a-quote/` });
  } catch (e) {
    done.delete(key); done.delete(id);
    console.error("[leads] delivery failed:", e instanceof Error ? e.message : "unknown error"); // never log the customer's details
    return fail(502, "Your request didn’t go through.");
  }
  return success();
}
