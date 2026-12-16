import Link from "next/link";
import type { Faq } from "@/content/types";
import { reviews, type ReviewKey } from "@/content/reviews";
import { areas, areaPath } from "@/content/areas";
import { site } from "@/lib/site";
import { BeforeAfter } from "./BeforeAfter";
import { Phone } from "./icons";
import { Photo } from "./Photo";
import { Who } from "./Reviews";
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
    <div className="space-y-3">
      {items.map((f) => (
        <details key={f.q} className="faq card !p-0">
          <summary className="flex items-start justify-between gap-6 rounded-card px-6 py-5">
            <H className="!text-[1.13rem]">{f.q}</H>
            <span className="sign relative mt-1 h-4 w-4 shrink-0 text-action" aria-hidden="true" />
          </summary>
          <p className="rich max-w-2xl px-6 pb-6 text-ink-soft"><Rich text={f.a} /></p>
        </details>
      ))}
    </div>
  );
}

export function PullQuote({ review, className = "", excerpt }: { review: ReviewKey; excerpt?: string; className?: string }) {
  const r = reviews[review];
  return (
    <figure className={`card relative overflow-hidden !p-7 sm:!p-10 ${className}`}>
      <svg viewBox="0 0 48 36" className="mb-5 h-9 w-12 text-pink" fill="currentColor" aria-hidden="true"><path d="M0 36V20C0 8 7 1 20 0v8c-6 1-9 4-9 10h9v18zm27 0V20C27 8 34 1 47 0v8c-6 1-9 4-9 10h9v18z" /></svg>
      <blockquote className="font-display text-[clamp(1.35rem,1.1rem+1vw,1.85rem)] font-semibold leading-[1.32] tracking-[-0.015em]">
        <p>“{excerpt ?? r.short}”</p>
      </blockquote>
      <div className="mt-7"><Who name={r.name} about={r.about} /></div>
    </figure>
  );
}

export function FridgeCompare({ fill = false }: { fill?: boolean }) {
  return <BeforeAfter fill={fill} before={<Photo name="fridgeBefore" sizes="(min-width:1024px) 560px, 92vw" className="h-full w-full" />} after={<Photo name="fridgeAfter" sizes="(min-width:1024px) 560px, 92vw" className="h-full w-full" />} />;
}

const shots = [
  { name: "bathtub", label: "Tub and tile, after scrubbing", cls: "" },
  { name: "vacant", label: "Vacant apartment, after cleaning", cls: "" },
  { name: "walkway", label: "Building entry on a regular schedule", cls: "sm:col-span-2" },
] as const;

/** House Pals' own job photos: the comparison on the left, three captioned photos beside it. */
export function ResultsGrid() {
  return (
    <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
      <FridgeCompare fill />
      <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
        {shots.map((p) => (
          <figure key={p.name} className={`relative overflow-hidden rounded-card ${p.cls}`}>
            <Photo name={p.name} sizes={p.cls ? "(min-width:1024px) 640px, 92vw" : "(min-width:1024px) 310px, (min-width:640px) 45vw, 92vw"} className="aspect-[4/3] h-full w-full" />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-white px-4 py-1.5 text-[0.93rem] font-semibold">{p.label}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/** The five cities in their real north-to-south order, drawn as stops on a line. */
export function PeninsulaLine({ notes }: { notes: Record<string, string> }) {
  return (
    <ol className="grid gap-3 md:grid-cols-5 md:gap-4">
      {areas.map((a, i) => {
        const home = a.slug === "san-bruno-ca";
        return (
          <li key={a.slug} className="group relative pl-10 md:pl-0 md:pt-11">
            {i < areas.length - 1 && <span aria-hidden="true" className="absolute left-[11px] top-1/2 h-[calc(100%+0.75rem)] w-[3px] bg-ink md:left-1/2 md:top-[11px] md:h-[3px] md:w-[calc(100%+1rem)]" />}
            <span aria-hidden="true" className={`absolute left-0 top-1/2 h-[25px] w-[25px] -translate-y-1/2 rounded-full border-[5px] border-ink md:left-1/2 md:top-0 md:-translate-x-1/2 md:translate-y-0 ${home ? "bg-pink" : "bg-white"}`} />
            <div className={`h-full rounded-card p-5 transition-transform duration-200 group-hover:-translate-y-1 md:text-center ${home ? "on-dark bg-ink text-white" : "bg-white shadow-[0_10px_30px_-18px_rgb(25_29_32/0.28)]"}`}>
              <h3 className="!text-[1.25rem]"><Link href={areaPath(a.slug)} className="underline decoration-transparent decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:decoration-pink">{a.city}</Link></h3>
              {home && <p className="font-semibold text-blush-deep">Our home base</p>}
              <p className={`mt-1.5 text-[0.98rem] leading-snug ${home ? "text-white/80" : "text-ink-soft"}`}>{notes[a.slug]}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function CtaBand({ h2, text, kind = "residential", over = "" }: { over?: string; h2: string; text: string; kind?: "residential" | "commercial" | "both" }) {
  // `over` is the tone of the section above, which shows beside the roof peak
  return (
    <div className={over}><section className="on-action roof-top -mb-px bg-action text-white">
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
    </section></div>
  );
}
