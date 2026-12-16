import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { deliverLead, leadDeliveryReady, webhookPayload } from "../src/lib/ghl.ts";
import { toE164, validateLead } from "../src/lib/lead.ts";

const home = { name: "Test Person", phone: "(415) 555-0134", zip: "94066" };

test("phone numbers are normalized, and bad ones rejected", () => {
  assert.equal(toE164("415.555.0134"), "+14155550134");
  assert.equal(toE164("+1 415 555 0134"), "+14155550134");
  for (const bad of ["555-0134", "115 555 0134", "letters", ""]) assert.equal(toE164(bad), null);
});

test("home form needs name, phone and ZIP only", () => {
  assert.deepEqual(validateLead("residential", home).errors, {});
  assert.deepEqual(Object.keys(validateLead("residential", {}).errors).sort(), ["name", "phone", "zip"]);
  assert.ok(validateLead("residential", { ...home, email: "nope" }).errors.email);
});

test("commercial form also needs email and location", () => {
  assert.deepEqual(Object.keys(validateLead("commercial", {}).errors).sort(), ["email", "location", "name", "phone"]);
});

test("unknown fields are dropped, control characters removed, length capped", () => {
  const { values } = validateLead("residential", { ...home, name: "A\u0000B\r\nC", admin: "1", message: "x".repeat(9000), zip: { $ne: 1 } });
  assert.equal(values.admin, undefined);
  assert.ok(!/[\r\n\u0000]/.test(values.name));
  assert.equal(values.message.length, 2000);
  assert.equal(values.zip, "");
});

const lead = { id: "id-1", kind: "residential", values: { ...validateLead("residential", home).values, message: "Two cats" }, attribution: { utm_source: "google" }, page: "https://example.test/" };
const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; for (const k of ["GHL_PRIVATE_TOKEN", "GHL_LOCATION_ID", "GHL_WEBHOOK_URL", "LEAD_DRY_RUN", "SITE_INDEXABLE"]) delete process.env[k]; });

test("webhook payload carries attribution, source and an E.164 phone", () => {
  const p = webhookPayload(lead);
  assert.equal(p.phone, "+14155550134"); assert.equal(p.utm_source, "google"); assert.equal(p.lead_source, "Website: home quote"); assert.equal(p.first_name, "Test"); assert.equal(p.last_name, "Person");
});

test("API mode upserts the contact, then adds the note and tags without overwriting tags", async () => {
  process.env.GHL_PRIVATE_TOKEN = "t"; process.env.GHL_LOCATION_ID = "loc";
  const calls = [];
  globalThis.fetch = async (url, o) => { calls.push([url, JSON.parse(o.body), o.headers]); return Response.json({ contact: { id: "c1" } }); };
  await deliverLead(lead);
  assert.deepEqual(calls.map((c) => new URL(c[0]).pathname), ["/contacts/upsert", "/contacts/c1/notes", "/contacts/c1/tags"]);
  assert.equal(calls[0][1].tags, undefined); assert.equal(calls[0][1].locationId, "loc"); assert.equal(calls[0][2].Version, "2021-07-28");
  assert.match(calls[1][1].body, /Two cats/); assert.match(calls[1][1].body, /utm_source: google/);
});

test("a failed note fails the lead; a failed tag does not", async () => {
  process.env.GHL_PRIVATE_TOKEN = "t"; process.env.GHL_LOCATION_ID = "loc";
  const failing = (part) => async (url) => (url.endsWith(part) ? new Response("", { status: 500 }) : Response.json({ contact: { id: "c1" } }));
  globalThis.fetch = failing("/notes"); await assert.rejects(deliverLead(lead));
  globalThis.fetch = failing("/tags"); await deliverLead(lead);
});

test("dry run is ignored on the production launch", () => {
  process.env.LEAD_DRY_RUN = "true"; assert.equal(leadDeliveryReady(), true);
  process.env.SITE_INDEXABLE = "true"; assert.equal(leadDeliveryReady(), false);
});
