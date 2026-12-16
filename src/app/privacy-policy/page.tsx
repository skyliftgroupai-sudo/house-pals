import { JsonLd } from "@/components/JsonLd";
import { Legal } from "@/components/Legal";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { pageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const p = corePages.privacy;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["Privacy Policy", p.path]];

// Describes what this website does. Needs review by the client and their lawyer before launch.
const sections = [
  { h2: "What we collect", body: ["When you send a quote request, we receive the answers you type into the form:"], list: ["Your name, phone number and email address", "Your ZIP code or the property’s location", "Details about the property and the cleaning you want", "Anything you add in the notes"] },
  { h2: "How you found us", body: ["With a quote request we also receive the first page you visited, the website that sent you and any campaign tags in the link. That tells us which ads and listings are worth paying for. This information stays in your browser until you send the form."] },
  { h2: "How we use it", body: ["We use your details to reply to your request, prepare a quote and arrange the cleaning if you hire us. We don’t sell your information. Sending the form doesn’t sign you up for marketing texts or emails."] },
  { h2: "Who handles it for us", body: ["Your request is stored in our customer management system, GoHighLevel. Our website host processes the traffic needed to show you the site. A spam check from Cloudflare may run on the form. These companies process data to provide their service to us."] },
  { h2: "Cookies and analytics", body: ["The site works without analytics cookies. If analytics are switched on, we ask first, and nothing loads unless you agree. We treat a Global Privacy Control signal from your browser as a no. To change your answer, clear this site’s data in your browser settings."] },
  { h2: "How long we keep it", body: ["We keep requests and customer records for as long as we need them to serve you and to meet tax and legal duties. You can ask us to delete yours sooner."] },
  { h2: "Your choices", body: [`You can ask what we hold about you, ask us to correct it or ask us to delete it. Email ${site.email} or call ${site.phone}. We may need to confirm it’s really you first.`] },
  { h2: "Children", body: ["This website is for adults arranging cleaning services. We don’t knowingly collect information from children."] },
  { h2: "Changes", body: ["If we change this policy, we’ll post the new version here and update the date at the top."] },
];

export default function PrivacyPage() {
  return <><Legal trail={trail} h1={p.h1} updated="December 16, 2026" sections={sections} /><JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, trail })} /></>;
}
