import Link from "next/link";
import { areas, areaPath } from "@/content/areas";
import { commercial, residential, servicePath } from "@/content/services";
import { site } from "@/lib/site";
import { Brand } from "./Brand";

function Col({ title, links }: { title: string; links: [string, string][] }) {
  const id = `footer-${title.toLowerCase().replace(/ /g, "-")}`;
  return (
    <div>
      {/* A label, not a heading: as h2s these four repeated in the outline of every page. Same type settings as a footer h2. */}
      <p id={id} className="font-display text-[1.05rem] font-bold leading-[1.12] tracking-normal text-white [text-wrap:balance]">{title}</p>
      <ul aria-labelledby={id} className="mt-3 space-y-0.5 text-[0.98rem]">
        {links.map(([label, href]) => <li key={href}><Link href={href} className="inline-block py-1 text-white/80 underline-offset-4 hover:text-white hover:underline hover:decoration-pink">{label}</Link></li>)}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="wrap grid gap-12 pb-12 pt-16 lg:grid-cols-[1.15fr_2.6fr] lg:gap-16 lg:pt-20">
        <div>
          <Brand dark size="footer" />
          <p className="mt-6 max-w-sm text-white/80">A woman-owned cleaning company from San Bruno. We’ve looked after Bay Area homes and buildings since 1994.</p>
          <address className="mt-6 space-y-1 not-italic">
            <a href={site.phoneHref} className="block font-display text-2xl font-bold hover:text-blush-deep">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="inline-block py-1 text-white/80 underline decoration-pink underline-offset-4 hover:text-white">{site.email}</a>
            <p className="text-white/80">{site.city}, {site.region} {site.zip}</p>
          </address>
          <p className="mt-4 text-white/80">{site.hours}<br />{site.hoursWeekend}</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 md:gap-x-8">
          <Col title="Residential" links={residential.map((s) => [s.nav, servicePath(s.slug)])} />
          <Col title="Commercial" links={commercial.map((s) => [s.nav, servicePath(s.slug)])} />
          <Col title="Service areas" links={[...areas.map((a) => [a.city, areaPath(a.slug)] as [string, string]), ["All service areas", "/service-areas/"]]} />
          <Col title="Company" links={[["About us", "/about/"], ["Our founder", "/about/our-founder/"], ["Reviews", "/reviews/"], ["Photos of our work", "/gallery/"], ["Cleaning for a Reason", "/cleaning-for-a-reason/"], ["Cleaning advice", "/blog/"], ["FAQ", "/faq/"], ["Contact", "/contact/"], ["Request a quote", "/request-a-quote/"]]} />
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-4 pb-24 pt-6 text-[0.93rem] text-white/75 md:flex-row md:items-center md:justify-between md:pb-6">
          <p>© {new Date().getFullYear()} House Pals. Business license {site.license}.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            <li><a className="inline-block py-1 hover:text-white hover:underline" href={site.social.facebook} rel="noopener">Facebook</a></li>
            <li><a className="inline-block py-1 hover:text-white hover:underline" href={site.googleProfile} target="_blank" rel="noopener">House Pals on Google</a></li>
            <li><a className="inline-block py-1 hover:text-white hover:underline" href={site.social.yelp} rel="noopener">Yelp</a></li>
            <li><Link className="inline-block py-1 hover:text-white hover:underline" href="/privacy-policy/">Privacy policy</Link></li>
            <li><Link className="inline-block py-1 hover:text-white hover:underline" href="/terms-and-conditions/">Terms and conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
