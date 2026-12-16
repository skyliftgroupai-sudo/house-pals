import { LABELS, toE164, type LeadKind, type Values } from "./lead.ts";

/** Server only. Reads secrets from the environment and is imported by the API route alone. */
export type Lead = { id: string; kind: LeadKind; values: Values; attribution: Record<string, string>; page: string };

const dryRun = () => process.env.LEAD_DRY_RUN === "true" && process.env.SITE_INDEXABLE !== "true";
const api = () => Boolean(process.env.GHL_PRIVATE_TOKEN && process.env.GHL_LOCATION_ID);
export const leadDeliveryReady = () => dryRun() || Boolean(process.env.GHL_WEBHOOK_URL) || api();

const sourceOf = (l: Lead) => (l.kind === "commercial" ? "Website: commercial quote" : "Website: home quote");

export function leadNote(l: Lead) {
  const answers = Object.entries(l.values).filter(([, v]) => v).map(([k, v]) => `${LABELS[k]}: ${v}`);
  const source = Object.entries(l.attribution).map(([k, v]) => `${k}: ${v}`);
  return [sourceOf(l), "", ...answers, ...(source.length ? ["", "Where they came from", ...source] : []), "", `Request ID: ${l.id}`].join("\n");
}

export function webhookPayload(l: Lead) {
  const [first, ...rest] = l.values.name.split(/\s+/);
  return { ...l.values, first_name: first, last_name: rest.join(" "), phone: toE164(l.values.phone), lead_type: l.kind, lead_source: sourceOf(l), submission_id: l.id, page_url: l.page, ...l.attribution };
}

async function call(url: string, body: object, headers: Record<string, string> = {}) {
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json", ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(9000) });
  if (!r.ok) throw new Error(`${new URL(url).hostname} answered ${r.status}`);
  return r.json().catch(() => ({}));
}

export async function deliverLead(l: Lead) {
  if (dryRun()) { console.info(`[leads] dry run ok: ${l.kind} ${l.id}`); return; }
  // One destination only, so a lead is never created twice
  if (process.env.GHL_WEBHOOK_URL) { await call(process.env.GHL_WEBHOOK_URL, webhookPayload(l)); return; }

  const base = "https://services.leadconnectorhq.com";
  const auth = { Authorization: `Bearer ${process.env.GHL_PRIVATE_TOKEN}`, Version: "2021-07-28" };
  const p = webhookPayload(l);
  const res = await call(`${base}/contacts/upsert`, {
    locationId: process.env.GHL_LOCATION_ID, firstName: p.first_name, lastName: p.last_name, phone: p.phone, source: p.lead_source,
    ...(l.values.email && { email: l.values.email }), ...(l.values.zip && { postalCode: l.values.zip }), ...(l.values.company && { companyName: l.values.company }),
  }, auth);
  const id = res.contact?.id;
  if (!id) throw new Error("GoHighLevel returned no contact id");
  // Tags go through their own endpoint because sending them with the upsert replaces a contact's existing tags.
  // The note holds the customer's answers, so if it fails the request fails and can safely be sent again (upsert won't duplicate).
  await call(`${base}/contacts/${id}/notes`, { body: leadNote(l) }, auth);
  await call(`${base}/contacts/${id}/tags`, { tags: ["website lead", `${l.kind} quote`] }, auth)
    .catch((e: Error) => console.error("[leads] contact saved but tagging failed:", e.message));
}
