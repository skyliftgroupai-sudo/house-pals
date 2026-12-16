import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { Rich } from "@/components/Rich";
import { Who } from "@/components/Reviews";
import { Crumbs, CtaBand, FaqList } from "@/components/Sections";
import { areaPath, areas, getArea } from "@/content/areas";
import { reviews } from "@/content/reviews";
import type { Area } from "@/content/types";
import { pageMeta } from "@/lib/metadata";
import { areaSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => areas.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const a = getArea((await params).slug);
  return a ? pageMeta({ path: areaPath(a.slug), title: a.seo.title, description: a.seo.description }) : {};
}

function Nearby({ a }: { a: Area }) {
  return (
    <>
      <p className="font-semibold">Nearby cities we clean</p>
      <ul className="mt-2">{a.nearby.map((n) => <li key={n}><Link href={areaPath(n)} className="link inline-block py-1">{getArea(n)!.city}</Link></li>)}</ul>
    </>
  );
}

export default async function AreaPage({ params }: Props) {
  const a = getArea((await params).slug);
  if (!a) notFound();
  const trail: [string, string][] = [["Home", "/"], ["Service Areas", "/service-areas/"], [a.city, areaPath(a.slug)]];
  const many = a.reviews.keys.length > 1;
  return (
    <>
      <section className="tone-blush overflow-hidden pb-12 lg:pb-16">
        <div className="wrap pt-6"><Crumbs trail={trail} /></div>
        <div className="wrap grid gap-10 pt-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="self-center lg:py-12">
            <h1>{a.h1}</h1>
            <p className="lead mt-5 max-w-xl">{a.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3"><Link href="/request-a-quote/" data-cta={`hero-${a.slug}`} className="btn">Request a free quote</Link><a href={site.phoneHref} className="btn-line">Call {site.phone}</a></div>
          </div>
          {/* Runs off the right edge of the window on large screens */}
          <div className="lg:mr-[calc((100vw-min(100vw-2.5rem,81rem))/-2)]"><Photo name={a.hero} priority sizes="(min-width:1024px) 50vw, 92vw" className="aspect-[3/2] h-full max-h-[32rem] w-full rounded-card lg:rounded-r-none" /></div>
        </div>
      </section>

      <section className="tone-white band-sm">
        <div className="wrap grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <h2>{a.company.h2}</h2>
          <div className="rich space-y-5 text-[1.12rem]">{a.company.body.map((t) => <p key={t}><Rich text={t} /></p>)}</div>
        </div>
      </section>

      <section className="tone-sage band-sm">
        <div className="wrap">
          <h2 className="max-w-2xl">{a.servicesH2}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            {a.services.map((s, i) => (
              <li key={s.h3} className={`card ${a.services.length === 5 && i > 1 ? "lg:col-span-2" : a.services.length % 3 === 0 ? "lg:col-span-2" : "lg:col-span-3"} ${a.services.length % 2 && i === a.services.length - 1 ? "md:col-span-2" : ""}`}><h3>{s.h3}</h3><p className="mt-1.5 text-ink-soft">{s.text}</p><p className="mt-3"><Link href={s.href} className="link">{s.link}</Link></p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="tone-white band-sm">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div><h2>{a.neighborhoods.h2}</h2><p className="mt-4 text-ink-soft">{a.neighborhoods.lead}</p></div>
          <div>
            <ul className="flex flex-wrap gap-2.5 font-display text-[1.05rem] font-semibold">{a.neighborhoods.list.map((n) => <li key={n} className="rounded-full bg-blush px-5 py-2.5 leading-snug">{n}</li>)}</ul>
            <p className="mt-6 text-ink-soft">{a.neighborhoods.note}</p>
          </div>
        </div>
      </section>

      <section className="tone-blush band-sm">
        <div className="wrap">
          <h2 className="max-w-2xl">{a.local.h2}</h2>
          <div className={`mt-8 grid gap-4 lg:gap-5 ${a.local.items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>{a.local.items.map((i) => <div key={i.h3} className="card"><h3>{i.h3}</h3><p className="mt-2 text-ink-soft">{i.text}</p></div>)}</div>
        </div>
      </section>

      <section className="tone-white band-sm">
        <div className="wrap grid gap-4 lg:grid-cols-2 lg:gap-5">
          <div className="card lg:!p-10"><h2 className="!text-[2rem]">{a.why.h2}</h2><div className="rich mt-5 space-y-4">{a.why.body.map((t) => <p key={t}><Rich text={t} /></p>)}</div></div>
          <div className="card !bg-sage lg:!p-10"><h2 className="!text-[2rem]">{a.cost.h2}</h2><div className="rich mt-5 space-y-4">{a.cost.body.map((t) => <p key={t}><Rich text={t} /></p>)}</div></div>
        </div>
      </section>

      <section className="tone-sage band-sm">
        <div className="wrap">
          <h2>{a.reviews.h2}</h2><p className="mt-3 text-ink-soft">{a.reviews.lead}</p>
          <div className={`mt-8 grid gap-5 ${many ? "lg:grid-cols-2" : "max-w-4xl"}`}>
            {a.reviews.keys.map((k) => (
              <figure key={k} className="card flex flex-col justify-between gap-7 lg:!p-9">
                <blockquote className={many ? "text-[1.12rem]" : "font-display text-[1.6rem] font-semibold leading-snug"}><p>“{many ? reviews[k].full : reviews[k].short}”</p></blockquote>
                <Who name={reviews[k].name} about={reviews[k].about} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <div className="tone-blush">
        <section className="band-sm wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <h2>Frequently Asked Questions</h2>
          <FaqList items={a.faqs} />
          <div className="lg:col-start-2"><Nearby a={a} /></div>
        </section>
        <CtaBand h2={a.cta.h2} text={a.cta.text} />
      </div>
      <JsonLd data={areaSchema(a, trail)} />
    </>
  );
}
