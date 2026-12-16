import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = { title: "Page Not Found | House Pals", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="tone-blush"><section className="wrap band">
      <h1>We Can’t Find That Page</h1>
      <p className="lead mt-5 max-w-xl">The address may be old or mistyped. One of these should get you where you were going.</p>
      <ul className="mt-9 max-w-xl border-b border-rule">
        {[["/services/", "All cleaning services"], ["/service-areas/", "Cities we serve"], ["/request-a-quote/", "Request a free quote"], ["/contact/", "Contact House Pals"]].map(([h, l]) => <li key={h} className="border-t border-rule"><Link href={h} className="block py-4 font-display text-xl font-bold hover:text-action">{l}</Link></li>)}
      </ul>
      <p className="mt-8">Or call <a href={site.phoneHref} className="link whitespace-nowrap">{site.phone}</a>.</p>
    </section></div>
  );
}
