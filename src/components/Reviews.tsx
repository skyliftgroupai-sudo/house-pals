import { googleRating, googleReviews, type GoogleReviewKey } from "@/content/google-reviews";
import { site } from "@/lib/site";
import { GoogleG, Star, Stars } from "./icons";

const tints = ["bg-action text-white", "bg-ink text-white", "bg-leaf text-white"];

export function Avatar({ name, dark = false, className = "h-12 w-12 text-[1.2rem]" }: { name: string; dark?: boolean; className?: string }) {
  return <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full font-display font-bold uppercase leading-none ${dark ? tints[0] : tints[(name.length + name.charCodeAt(0)) % 3]} ${className}`}>{name[0]}</span>;
}

export function Who({ name, about, google = false, dark = false }: { name: string; about: string; google?: boolean; dark?: boolean }) {
  return (
    <figcaption className="flex items-center gap-3.5">
      <Avatar name={name} dark={dark} />
      <span className="min-w-0 flex-1 leading-tight"><span className="block font-display text-[1.1rem] font-bold">{name}</span><span className="mt-1 block text-[0.95rem] opacity-80">{about}</span></span>
      {google && <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white"><GoogleG /><span className="sr-only">Review on Google</span></span>}
    </figcaption>
  );
}

/** A five-star Google review. `lead` shows only the opening paragraphs, unaltered. */
export function GoogleCard({ k, lead, feature = false, className = "" }: { k: GoogleReviewKey; lead?: number; feature?: boolean; className?: string }) {
  const r = googleReviews[k];
  const text: string[] = lead ? r.text.slice(0, lead) : r.text;
  return (
    <figure className={`flex flex-col rounded-card p-6 sm:p-8 ${feature ? "on-dark bg-ink text-white" : "bg-white shadow-[0_10px_30px_-18px_rgb(25_29_32/0.28)]"} ${className}`}>
      <Stars />
      <blockquote className={`mt-4 flex-1 space-y-3 ${feature ? "text-[1.12rem]" : ""}`}>{text.map((t) => <p key={t}>{t}</p>)}</blockquote>
      <div className={`mt-6 border-t pt-5 ${feature ? "border-white/20" : "border-rule"}`}><Who name={r.name} about={r.about} google dark={feature} /></div>
    </figure>
  );
}

/** Small clickable rating used in the hero. */
export function RatingChip() {
  return (
    <a href={site.googleReviews} rel="noopener" className="inline-flex items-center gap-3 rounded-full bg-white py-2 pl-2.5 pr-5 shadow-[0_8px_24px_-14px_rgb(25_29_32/0.4)] transition-shadow hover:shadow-[0_10px_26px_-10px_rgb(25_29_32/0.45)]">
      <GoogleG className="h-7 w-7" />
      <span className="font-display text-xl font-bold leading-none">{googleRating.score}</span>
      <Star className="-ml-1.5 h-5 w-5 text-star" />
      <span className="text-[0.95rem] font-medium leading-tight">{googleRating.count} Google reviews</span>
    </a>
  );
}

export function RatingPanel({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-card bg-white p-7 shadow-[0_14px_40px_-22px_rgb(25_29_32/0.4)] sm:p-9 ${className}`}>
      <div className="flex items-center gap-5">
        <span className="font-display text-[4.5rem] font-extrabold leading-none tracking-[-0.04em]">{googleRating.score}</span>
        <div>
          <p className="flex items-center gap-2 font-display text-xl font-bold"><GoogleG className="h-6 w-6" />Google rating</p>
          <p className="mt-1 text-ink-soft">Out of 5, from {googleRating.count} reviews<br /><span className="text-[0.93rem]">As of {googleRating.checked}</span></p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={site.googleReviews} rel="noopener" className="btn">See all Google reviews</a>
      </div>
    </div>
  );
}
