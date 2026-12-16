// Runs against the production build: npm run build && npm test
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { after, before, test } from "node:test";
import { load } from "cheerio";
import { companyPages, founderBio } from "../src/content/company.ts";
import { gone, redirects } from "../src/lib/redirects.mjs";

const PORT = 3210, base = `http://localhost:${PORT}`, prod = "https://house-pals.com";
const received = []; let hook, app, paths; const pages = new Map();
const get = (p, o) => fetch(base + p, { redirect: "manual", ...o });

before(async () => {
  hook = createServer((q, r) => { let b = ""; q.on("data", (d) => (b += d)).on("end", () => { received.push(JSON.parse(b)); r.end("{}"); }); });
  await new Promise((r) => hook.listen(3211, r));
  app = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { env: { ...process.env, GHL_WEBHOOK_URL: "http://localhost:3211/", LEAD_DRY_RUN: "" }, stdio: "ignore" });
  for (let i = 0; ; i++) { try { await get("/robots.txt"); break; } catch { if (i > 60) throw new Error("server did not start"); await new Promise((r) => setTimeout(r, 500)); } }
  const xml = await (await get("/sitemap.xml")).text();
  paths = [...xml.matchAll(/<loc>([^<]+)/g)].map((m) => m[1].replace(prod, ""));
  for (const p of paths) { const r = await get(p); pages.set(p, { status: r.status, $: load(await r.text()) }); }
});
after(() => { app?.kill(); hook?.close(); });

test("every sitemap URL returns 200 and is its own canonical", () => {
  assert.ok(paths.length > 30);
  for (const [p, { status, $ }] of pages) { assert.equal(status, 200, p); assert.equal($("link[rel=canonical]").attr("href"), prod + p, p); }
});

test("titles, descriptions and H1s exist, are unique and fit", () => {
  for (const [name, read, min, max] of [["title", ($) => $("head title").text(), 20, 65], ["description", ($) => $("meta[name=description]").attr("content"), 70, 165], ["h1", ($) => $("h1").text(), 5, 90]]) {
    const seen = new Map();
    for (const [p, { $ }] of pages) { const v = read($); assert.ok(v && v.length >= min && v.length <= max, `${name} on ${p} (${v?.length}): ${v}`); assert.ok(!seen.has(v), `${name} repeated on ${p} and ${seen.get(v)}`); seen.set(v, p); }
  }
});

test("one H1 per page and no skipped heading levels", () => {
  for (const [p, { $ }] of pages) {
    assert.equal($("h1").length, 1, p); let last = 0;
    $("main :is(h1,h2,h3,h4,h5,h6)").each((_, e) => { const l = +e.tagName[1]; assert.ok(l <= last + 1, `${p}: H${last} to H${l} at "${$(e).text()}"`); last = l; });
  }
});

test("images have alt and dimensions; ids are unique", () => {
  for (const [p, { $ }] of pages) {
    $("img").each((_, e) => { assert.notEqual($(e).attr("alt"), undefined, p); assert.ok($(e).attr("width"), p); });
    const ids = $("[id]").map((_, e) => $(e).attr("id")).get(); assert.equal(new Set(ids).size, ids.length, `${p}: ${ids.filter((x, i) => ids.indexOf(x) !== i)}`);
  }
});

test("internal links resolve directly, including #anchors, and no page is an orphan", () => {
  const known = new Set(paths), linked = new Set();
  for (const [p, { $ }] of pages) $("a[href^='/'], a[href^='#']").each((_, e) => {
    const u = new URL($(e).attr("href"), base + p); if (u.pathname === "/thank-you/") return;
    assert.ok(known.has(u.pathname), `${p} links to ${u.pathname}`); if (u.pathname !== p) linked.add(u.pathname);
    if (u.hash) assert.ok(pages.get(u.pathname).$(`[id="${u.hash.slice(1)}"]`).length, `${p} links to missing ${u.pathname}${u.hash}`);
  });
  for (const p of paths) assert.ok(linked.has(p), `orphan: ${p}`);
});

test("JSON-LD parses, ids resolve, and nothing unverified is claimed", () => {
  for (const [p, { $ }] of pages) {
    const nodes = $("script[type='application/ld+json']").map((_, e) => JSON.parse($(e).text())).get().flatMap((g) => g["@graph"]);
    const defined = new Set(), refs = [];
    const walk = (o) => { if (!o || typeof o !== "object") return; if (Array.isArray(o)) return o.forEach(walk); if (o["@id"] && Object.keys(o).length > 1) defined.add(o["@id"]); else if (o["@id"]) refs.push(o["@id"]); Object.values(o).forEach(walk); };
    walk(nodes);
    for (const id of ["#business", "#website", "#founder"]) assert.ok(defined.has(`${prod}/${id}`), p);
    for (const r of refs) assert.ok(defined.has(r), `${p}: ${r} is referenced but not defined`);
    assert.doesNotMatch(JSON.stringify(nodes), /aggregateRating|"Review"|priceRange|GeoCoordinates|streetAddress/, p);
    const faq = nodes.find((n) => n["@type"] === "FAQPage"), text = $("main").text();
    for (const q of faq?.mainEntity ?? []) { assert.ok(text.includes(q.name), `${p}: ${q.name}`); assert.ok(text.includes(q.acceptedAnswer.text), `${p}: answer to ${q.name}`); }
  }
});

test("each page type carries its structured data and one consistent business", () => {
  const seen = new Set();
  for (const [p, { $ }] of pages) {
    const nodes = $("script[type='application/ld+json']").map((_, e) => JSON.parse($(e).text())).get().flatMap((g) => g["@graph"]);
    const type = (t) => nodes.filter((n) => [].concat(n["@type"]).includes(t)), url = prod + p;
    const [biz] = type("LocalBusiness"); assert.equal(type("LocalBusiness").length, 1, p); seen.add(JSON.stringify(biz));
    assert.ok(nodes.some((n) => n["@id"] === `${url}#webpage` && n.url === url), p);
    if (p !== "/") assert.equal(type("BreadcrumbList")[0].itemListElement.at(-1).item, url, p);
    if (/^\/(services|service-areas)\/./.test(p)) { const [s] = type("Service"); assert.equal(s.url, url); assert.equal(s.provider["@id"], `${prod}/#business`); assert.ok(s.areaServed && s.offers && s.description, p); }
    if (/^\/blog\/./.test(p)) { const [a] = type("BlogPosting"); assert.equal(a.headline, $("h1").text(), p); assert.ok(a.datePublished && a.dateModified && a.author, p); }
    assert.doesNotMatch($.html(), /vercel\.app/, p);
  }
  assert.equal(seen.size, 1, "business details differ between pages");
});

test("company text in llms-full.txt matches the pages word for word", async () => {
  const full = await (await get("/llms-full.txt")).text(), text = (p) => pages.get(p).$("main").text();
  assert.ok(text("/").includes(founderBio));
  for (const { path, parts } of companyPages) for (const x of parts) for (const t of [x.h, ...x.text]) { assert.ok(text(path).includes(t), `${path}: ${t}`); assert.ok(full.includes(t), t); }
});

test("previews are noindex in both the header and the page", async () => {
  assert.match((await get("/")).headers.get("x-robots-tag"), /noindex/);
  for (const [p, { $ }] of pages) assert.match($("meta[name=robots]").attr("content"), /noindex/, p);
});

test("old URLs redirect once with a 301, removed ones return 410, unknown ones 404", async () => {
  for (const [from, to] of redirects) for (const f of [from, from.slice(0, -1)]) { const r = await get(f); if (f === from) assert.equal(r.status, 301, f); else assert.ok([301, 308].includes(r.status), f); const loc = new URL(r.headers.get("location"), base).pathname; assert.ok(loc === to || loc === from, `${f} -> ${loc}`); if (f === from) assert.equal((await get(loc)).status, 200, loc); }
  for (const [p] of gone) assert.equal((await get(p)).status, 410, p);
  assert.equal((await get("/no-such-page/")).status, 404); assert.equal((await get("/services/no-such/")).status, 404);
});

test("robots.txt, llms files and share image", async () => {
  const r = await (await get("/robots.txt")).text();
  assert.match(r, /Sitemap: https:\/\/house-pals\.com\/sitemap\.xml/); assert.match(r, /OAI-SearchBot/); assert.doesNotMatch(r, /Disallow: \/thank-you/);
  assert.match(r, /User-Agent: GPTBot[\s\S]*Disallow: \/\s/);
  for (const f of ["/llms.txt", "/llms-full.txt"]) { const t = await (await get(f)).text(); assert.match(t, /^# House Pals/); assert.doesNotMatch(t, /undefined|\[object/); for (const [, u] of t.matchAll(/\((https:\/\/house-pals\.com[^)]+)\)/g)) assert.equal((await get(u.replace(prod, ""))).status, 200, u); }
  assert.equal((await get("/og.jpg")).status, 200);
});

let n = 0;
const send = (body, headers = {}) => get("/api/leads/", { method: "POST", headers: { "Content-Type": "application/json", "x-real-ip": `10.0.0.${++n}`, ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });
const ok = { kind: "residential", name: "Test Person", phone: "415 555 0134", zip: "94066" };

test("a good lead reaches the CRM exactly once, even when sent twice", async () => {
  received.length = 0; const id = crypto.randomUUID();
  const lead = { ...ok, message: "twice", leadId: id, attribution: { utm_source: "google", evil: "x" } };
  assert.equal((await send(lead)).status, 200); assert.equal((await send(lead)).status, 200); assert.equal((await send({ ...lead, leadId: undefined })).status, 200);
  assert.equal(received.length, 1); assert.equal(received[0].utm_source, "google"); assert.equal(received[0].evil, undefined); assert.equal(received[0].submission_id, id);
});

test("bad, spam, cross-site and oversized requests never reach the CRM", async () => {
  received.length = 0;
  assert.equal((await send({ kind: "residential" })).status, 422);
  assert.equal((await send("not json")).status, 400);
  assert.equal((await send({ ...ok, website_url: "spam" })).status, 200);
  assert.equal((await send(ok, { "sec-fetch-site": "cross-site" })).status, 403);
  assert.equal((await send({ ...ok, message: "x".repeat(30000) })).status, 413);
  assert.equal(received.length, 0);
});

test("the sixth request from one address in ten minutes is refused", async () => {
  const codes = []; for (let i = 0; i < 6; i++) codes.push((await send({ ...ok, message: `rate ${i}` }, { "x-real-ip": "10.9.9.9" })).status);
  assert.deepEqual(codes, [200, 200, 200, 200, 200, 429]);
});

test("the form works without JavaScript", async () => {
  const r = await get("/api/leads/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", "x-real-ip": "10.1.1.1" }, body: new URLSearchParams({ ...ok, message: "no js" }) });
  assert.equal(r.status, 303); assert.equal(new URL(r.headers.get("location")).pathname, "/thank-you/");
});
