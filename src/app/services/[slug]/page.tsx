import Link from "next/link";
import { notFound } from "next/navigation";
import { BlockView, tonesFor } from "@/components/Blocks";
import { HouseFrame } from "@/components/HouseFrame";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { Rich } from "@/components/Rich";
import { Crumbs, CtaBand, FaqList } from "@/components/Sections";
import { photos } from "@/content/photos";
import { getService, servicePath, services } from "@/content/services";
import type { Service } from "@/content/types";
import { pageMeta } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  return s ? pageMeta({ path: servicePath(s.slug), title: s.seo.title, description: s.seo.description }) : {};
}

const trailFor = (s: Service): [string, string][] => [["Home", "/"], ["Services", "/services/"], [s.name, servicePath(s.slug)]];

function Actions({ s, dark = false }: { s: Service; dark?: boolean }) {
  const href = s.group === "commercial" ? "/request-a-quote/?type=commercial#quote" : `/request-a-quote/?service=${s.slug}`;
  return (
    <div className="mt-7 flex flex-wrap gap-3">
      <Link href={href} data-cta={`hero-${s.slug}`} className="btn">{s.group === "commercial" ? "Request a commercial quote" : "Request a free quote"}</Link>
      <a href={site.phoneHref} className={dark ? "btn-ghost" : "btn-line"}>Call {site.phone}</a>
    </div>
  );
}

function Hero({ s }: { s: Service }) {
  const trail = trailFor(s);
  if (s.heroStyle === "dark") return (
    <section className="on-dark bg-ink text-white">
      <div className="grid lg:grid-cols-[7fr_5fr]">
        <div className="px-5 pb-14 pt-6 sm:px-10 lg:pb-24 lg:pl-[max(1.25rem,calc((100vw-81rem)/2))] lg:pr-16">
          <Crumbs trail={trail} dark />
          <h1 className="mt-8 lg:mt-16">{s.h1}</h1>
          <p className="mt-5 max-w-xl text-[1.2rem] leading-normal text-white/85">{s.lead}</p>
          <Actions s={s} dark />
        </div>
        <div className="relative min-h-[17rem] lg:min-h-0"><div className="absolute inset-0"><Photo name={s.hero} priority sizes="(min-width:1024px) 42vw, 100vw" className="h-full w-full" /></div></div>
      </div>
    </section>
  );
  if (s.heroStyle === "house") return (
    <section className="tone-blush overflow-hidden border-b-[12px] border-ink">
      <div className="wrap pt-6"><Crumbs trail={trail} /></div>
      <div className="wrap grid items-end gap-8 pt-6 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="lg:pb-20"><h1>{s.h1}</h1><p className="lead mt-5 max-w-xl">{s.lead}</p><Actions s={s} /></div>
        <HouseFrame name={s.hero} priority sizes="(min-width:1024px) 760px, 115vw" className="mx-auto max-w-[28rem] lg:max-w-none" />
      </div>
    </section>
  );
  if (s.heroStyle === "tall") return (
    <section className="tone-blush">
      <div className="wrap pt-6"><Crumbs trail={trail} /></div>
      <div className="wrap grid gap-10 pb-12 lg:pb-16 pt-6 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div className="order-2 lg:order-1"><Photo name={s.hero} priority sizes="(min-width:1024px) 860px, 92vw" className="aspect-[4/3] w-full rounded-card lg:aspect-[6/7]" /></div>
        <div className="order-1 self-center lg:order-2"><h1>{s.h1}</h1><p className="lead mt-5 max-w-xl">{s.lead}</p><Actions s={s} /></div>
      </div>
    </section>
  );
  return (
    <section className="tone-blush pb-12 lg:pb-16">
      <div className="wrap pt-6"><Crumbs trail={trail} /></div>
      <div className="wrap grid items-end gap-x-16 gap-y-2 pb-10 pt-6 lg:grid-cols-[1.25fr_1fr] lg:pb-12"><h1>{s.h1}</h1><div><p className="lead mt-3">{s.lead}</p><Actions s={s} /></div></div>
      <div className="wrap"><Photo name={s.hero} priority sizes="(min-width:1340px) 1296px, 95vw" className="h-[15rem] w-full rounded-card sm:h-[22rem] lg:h-[28rem]" /></div>
      {photos[s.hero].real && <p className="wrap pt-3 text-[0.95rem] text-ink-soft">House Pals photo.</p>}
    </section>
  );
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = s.related.map((slug) => getService(slug)!);
  const { tones, next } = tonesFor(s.blocks);
  const faqTone = next(), lastTone = next();
  return (
    <>
      <Hero s={s} />
      {s.blocks.map((b, i) => <BlockView key={i} b={b} tone={tones[i]} />)}
      <section className={`band-sm ${faqTone}`}>
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16"><h2>{s.faqs.h2}</h2><FaqList items={s.faqs.items} /></div>
      </section>
      <div className={lastTone}>
        <section className="band-sm wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div><h2 className="!text-[1.9rem]">{s.areas.h2}</h2><p className="rich mt-4"><Rich text={s.areas.text} /></p></div>
          <div>
            <h2 className="!text-[1.9rem]">Related Services</h2>
            <ul className="mt-5 space-y-3">
              {related.map((r) => (
                <li key={r.slug} className="card group relative !py-5">
                  <h3 className="!text-[1.15rem]"><Link href={servicePath(r.slug)} className="after:absolute after:inset-0 group-hover:text-action">{r.name}</Link></h3>
                  <p className="text-[1rem] leading-snug text-ink-soft">{r.lead}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <CtaBand h2={s.cta.h2} text={s.cta.text} kind={s.group} />
      </div>
      <JsonLd data={serviceSchema(s, trailFor(s))} />
    </>
  );
}
