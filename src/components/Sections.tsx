import Link from "next/link";
import type { Faq } from "@/content/types";
import { reviews, type ReviewKey } from "@/content/reviews";
import { areas, areaPath } from "@/content/areas";
import { site } from "@/lib/site";
import { BeforeAfter } from "./BeforeAfter";
import { Phone } from "./icons";
import { Photo } from "./Photo";
import { Rich } from "./Rich";

export function Crumbs({ trail, dark = false }: { trail: [string, string][]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-[0.95rem] ${dark ? "text-white/75" : "text-ink-soft"}`}>
      <ol className="flex flex-wrap items-center gap-x-2">
        {trail.map(([label, href], i) => (
          <li key={href} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === trail.length - 1 ? <span aria-current="page" className="py-1">{label}</span> : <Link href={href} className="inline-block py-1 underline-offset-4 hover:underline">{label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function FaqList({ items, level = 3 }: { items: Faq[]; level?: 3 | 4 }) {
  const H = `h${level}` as "h3" | "h4";
  return (
    <div className="border-b border-rule">
      {items.map((f) => (
        <details key={f.q} className="faq border-t border-rule">
          <summary className="flex items-start justify-between gap-6 py-5">
            <H className="!text-[1.13rem]">{f.q}</H>
            <span className="sign relative mt-1 h-4 w-4 shrink-0 text-action" aria-hidden="true" />
          </summary>
          <p className="rich max-w-2xl pb-6 pr-8 text-ink-soft"><Rich text={f.a} /></p>
        </details>
      ))}
    </div>
  );
}

export function PullQuote({ review, className = "", excerpt }: { review: ReviewKey; excerpt?: string; className?: string }) {
  const r = reviews[review];
  return (
    <figure className={className}>
      <blockquote className="font-display text-[clamp(1.4rem,1.1rem+1.2vw,2rem)] font-semibold leading-[1.3] tracking-[-0.015em]">
        <p>“{excerpt ?? r.short}”</p>
      </blockquote>
      <figcaption className="mt-5 text-ink-soft"><span className="font-semibold text-ink">{r.name}</span><br />{r.about}</figcaption>
    </figure>
  );
}

export function FridgeCompare() {
  return <BeforeAfter before={<Photo name="fridgeBefore" sizes="(min-width:1024px) 480px, 92vw" className="h-full w-full" />} after={<Photo name="fridgeAfter" sizes="(min-width:1024px) 480px, 92vw" className="h-full w-full" />} />;
}

/** The five cities in their real north-to-south order, drawn as stops on a line. */
export function PeninsulaLine({ notes }: { notes: Record<string, string> }) {
  return (
    <ol className="relative grid gap-0 md:grid-cols-5">
      {areas.map((a, i) => {
        const home = a.slug === "san-bruno-ca";
        return (
          <li key={a.slug} className="relative pb-9 pl-11 last:pb-0 md:pb-0 md:pl-0 md:pr-6 md:pt-12">
            {i < areas.length - 1 && <span aria-hidden="true" className="absolute left-[11px] top-3 h-full w-[3px] bg-ink md:left-3 md:top-[13px] md:h-[3px] md:w-full" />}
            <span aria-hidden="true" className={`absolute left-0 top-1 h-[25px] w-[25px] rounded-full border-[5px] md:top-[2px] ${home ? "border-ink bg-pink" : "border-ink bg-white"}`} />
            <h3 className="!text-[1.35rem]"><Link href={areaPath(a.slug)} className="underline decoration-transparent decoration-2 underline-offset-4 hover:decoration-pink">{a.city}</Link></h3>
            {home && <p className="font-semibold text-action">Our home base</p>}
            <p className="mt-1.5 text-[1rem] leading-snug text-ink-soft">{notes[a.slug]}</p>
          </li>
        );
      })}
    </ol>
  );
}

export function CtaBand({ h2, text, kind = "residential" }: { h2: string; text: string; kind?: "residential" | "commercial" | "both" }) {
  return (
    <section className="on-action roof-top -mb-px bg-action text-white">
      <div className="wrap grid items-end gap-8 pb-16 pt-[clamp(6rem,12vw,11rem)] lg:grid-cols-[1.4fr_1fr] lg:pb-24">
        <div>
          <h2 className="max-w-xl !text-[clamp(2rem,1.5rem+2.2vw,3.25rem)]">{h2}</h2>
          <p className="mt-4 max-w-lg text-[1.15rem] text-white">{text}</p>
        </div>
        <div className="lg:justify-self-end">
          <div className="flex flex-wrap gap-3">
            <Link href={kind === "commercial" ? "/request-a-quote/?type=commercial#quote" : "/request-a-quote/"} data-cta="closing-band" className="btn-light">{kind === "commercial" ? "Request a commercial quote" : "Request a free quote"}</Link>
            {kind === "both" && <Link href="/request-a-quote/?type=commercial#quote" data-cta="closing-band-commercial" className="btn-ghost">Quote for a property</Link>}
          </div>
          <p className="mt-5">Or call <a href={site.phoneHref} className="inline-flex items-center gap-1.5 whitespace-nowrap font-display text-xl font-bold underline decoration-white/50 underline-offset-4 hover:decoration-white"><Phone />{site.phone}</a><br />{site.hours}</p>
        </div>
      </div>
    </section>
  );
}
