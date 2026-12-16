import { plain } from "@/components/Rich";
import { areaPath, areas } from "@/content/areas";
import { companyPages, founderBio } from "@/content/company";
import { faqGroups } from "@/content/faqs";
import { posts } from "@/content/posts";
import { commercial, residential, servicePath } from "@/content/services";
import type { Block, PostNode, Service } from "@/content/types";
import { corePages } from "./pages";
import { abs, site } from "./site";

/** Both files are generated from the same content as the pages, so they can't disagree with the website. */
const facts = `- Business: ${site.name}, founded ${site.founded}, woman-owned
- Founder and owner: ${site.founder}
- Based in: ${site.city}, ${site.region} ${site.zip}
- Cities served: ${areas.map((a) => a.city).join(", ")}
- Phone: ${site.phone}
- Email: ${site.email}
- Office hours: ${site.hours}. ${site.hoursWeekend}.
- Prices: quoted per job after a free, no-obligation consultation. No price list is published.
- Official profiles: ${Object.values(site.social).join(", ")}
- Community: partner of Cleaning for a Reason, a nonprofit that arranges free home cleaning for people with cancer`;

const line = (label: string, path: string, text: string) => `- [${label}](${abs(path)}): ${text}`;
const svc = (s: Service) => line(s.name, servicePath(s.slug), s.seo.description);

export const llmsTxt = () => `# ${site.name}

> ${site.description}

${facts}

${founderBio}

## Start here
${[corePages.home, corePages.services, corePages.areas, corePages.blog].map((p) => line(p.h1, p.path, p.description)).join("\n")}

## Home cleaning services
${residential.map(svc).join("\n")}

## Commercial and property cleaning services
${commercial.map(svc).join("\n")}

## Service areas
${areas.map((a) => line(`Cleaning services in ${a.city}, CA`, areaPath(a.slug), a.seo.description)).join("\n")}

## About and contact
${[corePages.about, corePages.founder, corePages.contact, corePages.quote, corePages.faq, corePages.reviews, corePages.gallery, corePages.cfr].map((p) => line(p.h1, p.path, p.description)).join("\n")}

## Guides
${posts.map((p) => line(p.h1, `/blog/${p.slug}/`, p.excerpt)).join("\n")}

## Optional
- [Full text of the key pages](${abs("/llms-full.txt")})
`;

const ul = (items: readonly string[]) => items.map((i) => `- ${i}`).join("\n");
const table = (cols: readonly string[], rows: readonly (readonly string[])[]) => [cols, cols.map(() => "---"), ...rows].map((r) => `| ${r.join(" | ")} |`).join("\n");
const points = (items: { h3: string; text: string }[]) => items.map((i) => `- **${i.h3}:** ${i.text}`).join("\n");

function block(b: Block): string {
  switch (b.type) {
    case "intro": return `### ${b.h2}\n${b.body.join("\n\n")}${b.aside ? `\n\n**${b.aside.h3}**\n${ul(b.aside.items)}` : ""}`;
    case "checklist": return `### ${b.h2}\n${b.lead}\n\n${b.groups.map((g) => `**${g.h3}**\n${ul(g.items)}`).join("\n\n")}${b.note ? `\n\n${b.note}` : ""}`;
    case "compare": return `### ${b.h2}\n${b.lead}\n\n${table(b.cols, b.rows)}${b.after ? `\n\n${b.after}` : ""}`;
    case "steps": case "points": return `### ${b.h2}\n${b.lead ? `${b.lead}\n\n` : ""}${points(b.items)}`;
    case "split": return `### ${b.h2}\n${b.body.join("\n\n")}${b.list ? `\n\n${ul(b.list)}` : ""}`;
    case "scope": case "exclusions": return `### ${b.h2}\n${b.lead}\n\n${ul(b.items)}`;
    case "pricing": return `### ${b.h2}\n${b.answer}\n\n${points(b.factors)}`;
    case "beforeAfter": case "quote": return "";
  }
}
function node(n: PostNode): string {
  switch (n.t) {
    case "h2": return `### ${n.text}`;
    case "h3": return `#### ${n.text}`;
    case "p": return n.text;
    case "ul": return ul(n.items);
    case "ol": return n.items.map((i, x) => `${x + 1}. ${i}`).join("\n");
    case "table": return table(n.cols, n.rows);
  }
}
const faqs = (items: { q: string; a: string }[]) => items.map((f) => `**${f.q}**\n${f.a}`).join("\n\n");
const join = (...parts: string[]) => parts.filter(Boolean).join("\n\n");

export const llmsFull = () => plain(join(
  `# ${site.name}: full text of key pages`, `> ${site.description}`, facts,
  ...companyPages.map(({ path, parts }) => join(`## ${Object.values(corePages).find((p) => p.path === path)!.h1}`, `URL: ${abs(path)}`, ...parts.map((x) => join(`### ${x.h}`, ...x.text)))),
  ...[...residential, ...commercial].map((s) => join(`## ${s.h1}`, `URL: ${abs(servicePath(s.slug))}`, s.lead, ...s.blocks.map(block), `### ${s.faqs.h2}`, faqs(s.faqs.items))),
  ...areas.map((a) => join(`## ${a.h1}`, `URL: ${abs(areaPath(a.slug))}`, a.lead, ...a.company.body, `### ${a.servicesH2}`, points(a.services), `### ${a.neighborhoods.h2}`, a.neighborhoods.list.join(", "), a.neighborhoods.note, `### ${a.local.h2}`, points(a.local.items), `### ${a.why.h2}`, ...a.why.body, `### ${a.cost.h2}`, ...a.cost.body, "### Frequently Asked Questions", faqs(a.faqs))),
  ...posts.map((p) => join(`## ${p.h1}`, `URL: ${abs(`/blog/${p.slug}/`)}`, p.answer, ...p.body.map(node))),
  `## ${corePages.faq.h1}`, `URL: ${abs(corePages.faq.path)}`, ...faqGroups.map((g) => join(`### ${g.h2}`, faqs(g.items))),
)) + "\n";
