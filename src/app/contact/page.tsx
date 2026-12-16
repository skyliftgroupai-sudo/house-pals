import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { areaPath, areas } from "@/content/areas";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { listOf, pageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const p = corePages.contact;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["Contact", p.path]];

export default function ContactPage() {
  return (
    <>
      <PageHead trail={trail} h1={p.h1} lead="Calling is the quickest way to reach us. Outside office hours, send an email or a quote request and we’ll reply when we’re back." />
      <section className="tone-white band-sm">
        <div className="wrap grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="on-dark rounded-[28px] bg-ink p-7 text-white sm:p-12">
            <h2>Call or Email</h2>
            <p className="mt-7"><a href={site.phoneHref} className="font-display text-[clamp(2.1rem,1.5rem+2.8vw,3.75rem)] font-bold leading-none tracking-tight decoration-pink decoration-4 underline-offset-8 hover:underline">{site.phone}</a></p>
            <p className="mt-5"><a href={`mailto:${site.email}`} className="link text-[1.15rem]">{site.email}</a></p>
            <dl className="mt-10 grid gap-6 border-t border-white/20 pt-7 sm:grid-cols-2">
              <div><dt className="font-semibold">Office hours</dt><dd className="text-white/80">{site.hours}<br />{site.hoursWeekend}</dd></div>
              <div><dt className="font-semibold">Based in</dt><dd className="text-white/80">{site.city}, {site.region} {site.zip}</dd></div>
            </dl>
          </div>
          <div className="card sm:!p-10">
            <h2 className="!text-[2rem]">Ask for a Quote</h2>
            <p className="mt-4 text-ink-soft">The form asks the questions we’d ask on the phone, so we can come back with a useful answer.</p>
            <div className="mt-6 flex flex-col items-start gap-3">
              <Link href="/request-a-quote/" data-cta="contact-home" className="btn">Quote for a home</Link>
              <Link href="/request-a-quote/?type=commercial#quote" data-cta="contact-commercial" className="btn-line">Quote for a business or building</Link>
            </div>
            <h2 className="mt-12 !text-[1.5rem]">Where We Clean</h2>
            <ul className="mt-3">{areas.map((a) => <li key={a.slug}><Link href={areaPath(a.slug)} className="link inline-block py-1">{a.city}</Link></li>)}</ul>
          </div>
        </div>
      </section>
      <section className="tone-sage band-sm">
        <div className="wrap grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <h2>Already a Customer?</h2>
          <p className="text-[1.12rem]">To change a visit, add a task or tell us something wasn’t right, please call. It’s the fastest way to get it to the right person. You’ll find answers to common questions on the <Link href="/faq/" className="link">FAQ page</Link>.</p>
        </div>
      </section>
      <JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, type: "ContactPage", trail, extra: listOf.business })} />
    </>
  );
}
