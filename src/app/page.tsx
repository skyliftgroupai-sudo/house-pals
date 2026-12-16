import Link from "next/link";
import { HouseFrame } from "@/components/HouseFrame";
import { TrustIcon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { GoogleCard, RatingChip, RatingPanel } from "@/components/Reviews";
import { CtaBand, FaqList, PeninsulaLine, ResultsGrid } from "@/components/Sections";
import { homeFaqs } from "@/content/faqs";
import type { PhotoKey } from "@/content/photos";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { listOf, pageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const p = corePages.home;
export const metadata = pageMeta(p);

const trust = [
  ["calendar", "Since 1994", "More than 30 years in business"],
  ["person", "Woman-owned", "Founded and run by Vickie Vasiloudis"],
  ["pin", "San Bruno based", "Five cities, all close to home"],
  ["leaf", "Eco-friendly first", "Gentler products come first"],
] as const;

const smaller: { h3: string; text: string; href: string; photo: PhotoKey }[] = [
  { h3: "Deep Cleaning", text: "Grout, baseboards, cabinet fronts and the other spots a quick clean misses.", href: "/services/deep-cleaning/", photo: "bathroom" },
  { h3: "Apartment Cleaning", text: "Studios, flats and condos, with access and parking worked out ahead of time.", href: "/services/apartment-cleaning/", photo: "apartment" },
  { h3: "Move-In & Move-Out Cleaning", text: "Closets, cabinets and appliances, cleaned while the place is empty.", href: "/services/move-in-move-out-cleaning/", photo: "emptyRoom" },
  { h3: "Eco-Friendly Cleaning", text: "Gentler products first, with your allergies, kids and pets in mind.", href: "/services/eco-friendly-cleaning/", photo: "bottles" },
];

const commercialList = [
  { h3: "Property Management Cleaning", text: "Common areas, units and small upkeep jobs under one vendor.", href: "/services/property-management-cleaning/" },
  { h3: "HOA & Common Area Cleaning", text: "Lobbies, halls, elevators and laundry rooms on a schedule.", href: "/services/hoa-cleaning/" },
  { h3: "Office & Commercial Cleaning", text: "Offices, shops, clinics and schools.", href: "/services/commercial-cleaning/" },
  { h3: "Vacancy & Turnover Cleaning", text: "Empty units ready for the next showing.", href: "/services/vacancy-turnover-cleaning/" },
  { h3: "Janitorial Services", text: "Daily, weekly or monthly building upkeep.", href: "/services/janitorial-services/" },
];

const why = [
  { h3: "Over 30 Years of Cleaning Experience", text: "House Pals opened in 1994. Some customers have been with us for more than ten years." },
  { h3: "Woman-Owned Local Business", text: "Vickie Vasiloudis founded the company and still runs it. You can talk to the owner." },
  { h3: "Environmentally Conscious Cleaning", text: "When a gentler product does the job, it’s the one we use." },
  { h3: "Personalized Cleaning Plans", text: "You tell us what matters and how often. We build the list around that." },
  { h3: "Professional and Reliable Service", text: "Our people are vetted and trained, and we work to keep familiar faces on your job." },
];

const process = [
  ["Request Your Cleaning Quote", "Call us or fill in the short form. Tell us about the space and what you’d like done."],
  ["Schedule Your Cleaning", "We go over the details, give you a price and agree on a date, or a regular schedule."],
  ["Enjoy a Cleaner Space", "We arrive with supplies and work from your list. If we missed something, tell us."],
];

export default function Home() {
  return (
    <>
      <section className="tone-blush overflow-hidden pb-10 lg:pb-14">
        <div className="wrap grid items-end gap-8 pt-9 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pt-10">
          <div className="lg:pb-16 xl:pb-20">
            <RatingChip />
            <h1 className="mt-6">{p.h1}</h1>
            <p className="lead mt-5 max-w-[34rem]">House Pals cleans homes, apartments and shared buildings from San Francisco to Millbrae. We’re a woman-owned company from San Bruno, and we’ve been at it since 1994.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/request-a-quote/" data-cta="home-hero" className="btn">Request a Free Quote</Link>
              <a href={site.phoneHref} className="btn-line">Call {site.phone}</a>
            </div>
          </div>
          <HouseFrame name="teamLiving" priority sizes="(min-width:1280px) 900px, (min-width:1024px) 68vw, 120vw" position="object-[44%_50%]" className="mx-auto max-w-[32rem] lg:max-w-none" />
        </div>
        {/* The rounded charcoal bar is the ground the house stands on */}
        <div className="wrap">
          <ul className="on-dark grid gap-x-6 gap-y-5 rounded-[28px] bg-ink px-6 py-7 text-white sm:grid-cols-2 sm:px-9 lg:grid-cols-4 lg:rounded-[40px] lg:py-8">
            {trust.map(([icon, a, b]) => (
              <li key={a} className="flex items-center gap-4">
                <span className="grid h-13 w-13 shrink-0 place-items-center rounded-full bg-action"><TrustIcon name={icon} /></span>
                <div>
                  <p className="font-display text-[1.2rem] font-bold leading-tight">{a}</p>
                  <p className="mt-0.5 text-[0.95rem] leading-snug text-white/80">{b}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="tone-white band">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative pb-[16%] pr-[14%]">
            <Photo name="window" sizes="(min-width:1024px) 540px, 80vw" className="aspect-[5/4] w-full rounded-card" />
            <Photo name="bathroomPlants" sizes="(min-width:1024px) 300px, 45vw" className="absolute bottom-0 right-0 aspect-square !w-[46%] rounded-card border-[8px] border-white" />
          </div>
          <div>
            <h2>Your Trusted Local Cleaning Company Since 1994</h2>
            <p className="mt-5">House Pals began with one person who found out early that she loved to clean. More than thirty years later it’s still a local company, and Vickie still answers for the work.</p>
            <p className="mt-4">We clean for families, renters, offices and the people who manage apartment buildings. The consultation is free. We ask how you use the space, agree on what needs doing, and put a price on it before we start.</p>
            <p className="mt-7"><Link href="/about/" className="btn-line">More about the company</Link></p>
          </div>
        </div>
      </section>

      <section className="tone-sage band">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2 className="max-w-xl">Professional Residential Cleaning Services</h2>
            <p className="max-w-md text-ink-soft">Not sure what to ask for? Tell us about the home and we’ll suggest the right kind of visit.</p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.55fr_1fr]">
            <article className="relative flex flex-col overflow-hidden rounded-card bg-white">
              <Photo name="kitchen" sizes="(min-width:1024px) 740px, 92vw" className="aspect-[16/9] w-full" />
              <div className="flex flex-1 flex-col p-7 lg:p-9">
                <h3 className="!text-[1.75rem]">House Cleaning</h3>
                <p className="mt-2 max-w-xl text-ink-soft">Kitchen, bathrooms, bedrooms and floors, with your own priorities added. Book once or keep us on the calendar. We bring the main supplies.</p>
                <p className="mt-5"><Link href="/services/house-cleaning/" className="link after:absolute after:inset-0">See what a visit includes</Link></p>
              </div>
            </article>
            <article className="on-dark relative flex flex-col overflow-hidden rounded-card bg-ink text-white">
              <Photo name="bedroom" alt="" sizes="(min-width:1024px) 480px, 92vw" className="h-52 w-full lg:h-auto lg:min-h-0 lg:flex-1 lg:basis-0" />
              <div className="p-7 pb-0 lg:px-9">
                <h3 className="!text-[1.75rem]">Recurring Cleaning</h3>
                <p className="mt-2 text-white/80">The same list, on the days we agree. Change the schedule when life changes.</p>
              </div>
              <div className="p-7 pt-5 lg:px-9">
                <dl className="divide-y divide-white/20 border-y border-white/20">
                  {[["Weekly", "Kids, pets, full houses"], ["Every two weeks", "Most family homes"], ["Monthly", "Smaller or quieter homes"]].map(([t, d]) => (
                    <div key={t} className="flex flex-wrap items-baseline justify-between gap-x-4 py-3"><dt className="font-display text-lg font-bold">{t}</dt><dd className="text-[0.98rem] text-white/75">{d}</dd></div>
                  ))}
                </dl>
                <p className="mt-6"><Link href="/services/recurring-cleaning/" className="link after:absolute after:inset-0">Compare schedules</Link></p>
              </div>
            </article>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {smaller.map((s) => (
              <li key={s.h3} className="group relative overflow-hidden rounded-card bg-white">
                <div className="overflow-hidden"><Photo name={s.photo} alt="" sizes="(min-width:1024px) 310px, 46vw" className="aspect-[4/3] w-full transition-transform duration-300 group-hover:scale-105" /></div>
                <div className="p-4 sm:p-6">
                  <h3 className="max-sm:!text-[1.08rem]"><Link href={s.href} className="after:absolute after:inset-0 group-hover:text-action">{s.h3}</Link></h3>
                  <p className="mt-2 text-[1rem] leading-snug text-ink-soft max-sm:hidden">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark bg-ink text-white">
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <figure className="relative min-h-[22rem] lg:min-h-full">
            <div className="absolute inset-0"><Photo name="walkway" sizes="(min-width:1024px) 42vw, 100vw" className="h-full w-full object-[50%_40%]" /></div>
            <figcaption className="absolute bottom-0 left-0 bg-ink px-4 py-2 text-[0.93rem]">A building entry we clean. House Pals photo.</figcaption>
          </figure>
          <div className="px-5 py-14 sm:px-10 lg:py-24 lg:pl-16 lg:pr-[max(2.5rem,calc((100vw-81rem)/2))]">
            <h2>Commercial &amp; Property Management Cleaning Services</h2>
            <p className="mt-5 max-w-xl text-[1.1rem] text-white/80">Owners, managers and boards hire us to keep shared spaces clean and to deal with the bulbs, spots and scuffs nobody else gets to.</p>
            <ul className="mt-9 border-b border-white/20">
              {commercialList.map((c) => (
                <li key={c.h3} className="group relative grid gap-x-8 border-t border-white/20 py-4 sm:grid-cols-[1.1fr_1fr] sm:items-baseline">
                  <h3 className="!text-[1.2rem]"><Link href={c.href} className="decoration-pink decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{c.h3}</Link></h3>
                  <p className="text-[1rem] text-white/75">{c.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/request-a-quote/?type=commercial#quote" data-cta="home-commercial" className="btn-light">Request a commercial quote</Link>
              <p className="text-white/80">The consultation is free.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="tone-white band">
        <div className="wrap">
          <h2 className="max-w-2xl">Why Bay Area Customers Choose House Pals</h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            {why.map((w, i) => (
              <div key={w.h3} className={`card ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "sm:col-span-2" : ""} ${i === 0 ? "on-action !bg-action text-white" : i === 1 ? "!bg-sage" : ""}`}>
                <h3 className="!text-[1.4rem]">{w.h3}</h3>
                <p className={`mt-2 max-w-xl ${i === 0 ? "text-white" : "text-ink-soft"}`}>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tone-blush band">
        <div className="wrap">
          <h2>How Our Cleaning Services Work</h2>
          <ol className="mt-9 grid gap-4 md:grid-cols-3 lg:gap-5">
            {process.map(([h, t], i) => (
              <li key={h} className="card">
                <span aria-hidden="true" className="num">{i + 1}</span>
                <h3 className="mt-5">{h}</h3>
                <p className="mt-2 text-ink-soft">{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="tone-white band">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center">
            <h2>Real Cleaning Results From House Pals</h2>
            <p className="lead mt-4">We took these photos on our own jobs. Drag the handle to see the fridge before we got to it.</p>
          </div>
          <div className="mt-10"><ResultsGrid /></div>
          <p className="mt-9 text-center"><Link href="/gallery/" className="btn-line">See all photos</Link></p>
        </div>
      </section>

      <section className="tone-sage pt-[clamp(3rem,2.2rem+3.2vw,5.25rem)]">
        <div className="wrap grid items-end gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="lg:self-center lg:pb-16">
            <h2>Meet Vickie — The Founder of House Pals</h2>
            <p className="mt-6">Vickie Vasiloudis learned to clean at her family’s home in Millbrae. It turned out she loved it. In 1994 she made it her business, and she has run House Pals ever since.</p>
            <p className="mt-4">She lives in San Bruno. Away from work she loves music, festivals, travel and dancing. Through Cleaning for a Reason, House Pals also gives free cleanings to people going through cancer treatment.</p>
            <p className="mt-7"><Link href="/about/our-founder/" className="btn">Read Vickie’s story</Link></p>
          </div>
          <div className="mx-auto w-full max-w-[26rem] lg:max-w-[31rem]">
            <HouseFrame name="vickie" sizes="(min-width:1024px) 500px, 88vw" position="object-[35%_30%]" />
          </div>
        </div>
      </section>

      <section className="tone-blush band">
        <div className="wrap">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div>
              <h2>What Our Customers Say About House Pals</h2>
              <p className="lead mt-4 max-w-xl">One wrote after ten years with us, another after almost twenty. These are their own words from Google.</p>
            </div>
            <RatingPanel />
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <GoogleCard k="bretForeman" />
            <GoogleCard k="krisNewton" feature />
            <GoogleCard k="peter" />
          </div>
          <p className="mt-9 text-center"><Link href="/reviews/" className="btn-line">Read all customer reviews</Link></p>
        </div>
      </section>

      <section className="tone-sage band">
        <div className="wrap">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2 className="max-w-2xl">Professional Cleaning Services Across the Bay Area</h2>
            <p><Link href="/service-areas/" className="btn-line">See all service areas</Link></p>
          </div>
          <PeninsulaLine notes={{
            "san-francisco-ca": "Flats, condos, offices and building common areas across the city.",
            "daly-city-ca": "Homes from Westlake to the Top of the Hill, fog and all.",
            "south-san-francisco-ca": "Houses on the hill and offices toward Oyster Point.",
            "san-bruno-ca": "Homes, HOAs and apartment buildings throughout 94066.",
            "millbrae-ca": "Family homes in the town where Vickie learned to clean.",
          }} />
        </div>
      </section>

      <section className="tone-white band-sm">
        <div className="wrap">
          <div className="on-dark grid items-stretch overflow-hidden rounded-[28px] bg-ink text-white lg:grid-cols-[1.35fr_1fr]">
            <div className="p-8 sm:p-12 lg:p-14">
              <h2>Proudly Giving Back Through Cleaning for a Reason</h2>
              <p className="mt-5 max-w-xl text-white/85">Cleaning for a Reason is a nonprofit that arranges free home cleanings for people with cancer. House Pals is a partner. When someone is in treatment, a clean home is one less thing to worry about.</p>
              <p className="mt-7"><Link href="/cleaning-for-a-reason/" className="btn-light">How the program works</Link></p>
            </div>
            <Photo name="living" sizes="(min-width:1024px) 560px, 92vw" className="h-60 w-full lg:h-full lg:max-h-[26rem]" />
          </div>
        </div>
      </section>

      <section className="tone-blush band">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div>
            <h2>Frequently Asked Questions</h2>
            <p className="mt-5 text-ink-soft">Don’t see your question? Call <a className="link whitespace-nowrap" href={site.phoneHref}>{site.phone}</a> or look through <Link href="/faq/" className="link">the full list</Link>.</p>
          </div>
          <FaqList items={homeFaqs} />
        </div>
      </section>

      <CtaBand over="bg-blush" h2="Ready for a Cleaner Home or Property?" text="Tell us what you need. The quote is free and there’s no obligation." kind="both" />
      <JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, image: "teamLiving", faqs: homeFaqs, extra: listOf.business })} />
    </>
  );
}
