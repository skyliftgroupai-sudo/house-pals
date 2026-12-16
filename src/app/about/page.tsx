import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { CtaBand, PullQuote } from "@/components/Sections";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { listOf, pageSchema } from "@/lib/schema";

const p = corePages.about;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["About", p.path]];

const principles = [
  ["A plan that fits the place", "We don’t arrive with a package. We ask how you use the space and write the list from your answers."],
  ["People we vet and train", "Every cleaner is vetted and trained. We can’t promise the same person every time, but we try to keep faces familiar."],
  ["Gentler products first", "If an eco-friendly product will do the job, it’s our first choice. When it won’t, we’ll tell you."],
  ["Someone to call", "Vickie runs the company. If something isn’t right, you can speak to the person in charge."],
];

export default function AboutPage() {
  return (
    <>
      <PageHead trail={trail} h1={p.h1} lead="House Pals has cleaned homes and buildings around San Bruno since 1994. It’s woman-owned and still run by the person who started it." />
      <section className="tone-blush -mt-px">
        <div className="wrap"><Photo name="walkway" priority sizes="(min-width:1340px) 1296px, 95vw" className="h-[16rem] w-full rounded-card object-[50%_38%] sm:h-[24rem] lg:h-[29rem]" /></div>
        <p className="wrap pb-10 pt-3 text-[0.95rem] text-ink-soft">The planted entry of an apartment building we clean. House Pals photo.</p>
      </section>
      <section className="tone-white band">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <h2>Thirty Years on the Peninsula</h2>
          <div className="space-y-5 text-[1.12rem]">
            <p>Vickie Vasiloudis started House Pals in 1994. Today we clean homes, apartment buildings, HOA common areas, offices, clinics and schools in San Bruno, Millbrae, Daly City, South San Francisco and San Francisco.</p>
            <p>Every job starts with a free consultation. We find out what you need, agree on the list and give you a price. From then on you deal with a local office, not a call center.</p>
            <p><Link href="/about/our-founder/" className="link">Meet Vickie, our founder</Link></p>
          </div>
        </div>
      </section>
      <section className="tone-sage band">
        <div className="wrap">
          <h2 className="max-w-xl">How We Work</h2>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:gap-5">
            {principles.map(([h, t]) => <div key={h} className="card"><h3>{h}</h3><p className="mt-2 text-ink-soft">{t}</p></div>)}
          </div>
        </div>
      </section>
      <section className="tone-white band">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2>Who We Clean For</h2>
            <ul className="ticks mt-6 space-y-3 text-[1.08rem]">
              <li>Homeowners who want <Link className="link" href="/services/recurring-cleaning/">regular help</Link></li>
              <li>Renters and <Link className="link" href="/services/apartment-cleaning/">apartment residents</Link></li>
              <li>People <Link className="link" href="/services/move-in-move-out-cleaning/">moving in or out</Link></li>
              <li><Link className="link" href="/services/property-management-cleaning/">Property managers</Link> and building owners</li>
              <li><Link className="link" href="/services/hoa-cleaning/">HOA boards</Link></li>
              <li><Link className="link" href="/services/commercial-cleaning/">Offices, shops, clinics and schools</Link></li>
            </ul>
          </div>
          <PullQuote review="bob" className="self-center" />
        </div>
      </section>
      <section className="tone-blush">
        <div className="wrap band-sm grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <h2>Giving Back</h2>
          <p className="text-[1.12rem]">House Pals is a partner of Cleaning for a Reason, which arranges free home cleanings for people with cancer. <Link href="/cleaning-for-a-reason/" className="link">Read how it works and who can apply</Link>.</p>
        </div>
      </section>
      <div className="bg-blush"><CtaBand h2="Talk to Us About Your Place" text="Homes, apartments, offices and whole buildings. The consultation is free." kind="both" /></div>
      <JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, type: "AboutPage", trail, image: "walkway", extra: listOf.business })} />
    </>
  );
}
