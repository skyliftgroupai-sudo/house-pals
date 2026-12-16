import { JsonLd } from "@/components/JsonLd";
import { Legal } from "@/components/Legal";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { pageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const p = corePages.terms;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["Terms and Conditions", p.path]];

// Covers the website only. Service terms (payment, cancellation, damage, guarantee) must come from the client.
const sections = [
  { h2: "About these terms", body: ["These terms cover your use of the House Pals website. The terms for a cleaning job are agreed with you directly before the work starts."] },
  { h2: "Quote requests", body: ["The form on this site sends us a request. It isn’t a booking and it doesn’t commit you or us to anything. A cleaning is confirmed once we’ve spoken with you and agreed on the work, the price and the date."] },
  { h2: "Information on this site", body: ["We try to keep the service descriptions accurate and up to date. What’s included in your cleaning is the list we agree with you, which may differ from the general lists shown here.", "Cleaning guides on this site are general advice. Check the manufacturer’s instructions for your own surfaces and appliances."] },
  { h2: "Photos and text", body: ["The text, logo and House Pals photos belong to House Pals. Some other photos are licensed stock images, used to illustrate a service. Please ask before reusing anything."] },
  { h2: "Links to other sites", body: ["We link to a few outside websites, such as Cleaning for a Reason. We don’t control them and aren’t responsible for their content."] },
  { h2: "Questions", body: [`Email ${site.email} or call ${site.phone}, ${site.hours}. Details on how we handle personal information are in our [privacy policy](/privacy-policy/).`] },
];

export default function TermsPage() {
  return <><Legal trail={trail} h1={p.h1} updated="December 16, 2026" sections={sections} /><JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, trail })} /></>;
}
