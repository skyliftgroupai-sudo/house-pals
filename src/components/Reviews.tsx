import Image from "next/image";
import logo from "@/assets/brand/house-pals-logo.webp";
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

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

/** The average score drawn as stars, so 4.8 fills 96% of the row. */
function ScoreStars() {
  const row = [0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-6 w-6 shrink-0" />);
  return (
    <span role="img" aria-label={`${googleRating.score} out of 5 stars`} className="relative inline-flex text-[#d9d9d6]">
      {row}
      <span aria-hidden="true" className="absolute inset-y-0 left-0 flex overflow-hidden text-star" style={{ width: `${Number(googleRating.score) * 20}%` }}>{row}</span>
    </span>
  );
}

/** Small clickable rating used in the hero. */
export function RatingChip() {
  return (
    <a href={site.googleProfile} target="_blank" rel="noopener" className="inline-flex items-center gap-3 rounded-full bg-white py-2 pl-2.5 pr-5 shadow-[0_8px_24px_-14px_rgb(25_29_32/0.4)] transition-shadow hover:shadow-[0_10px_26px_-10px_rgb(25_29_32/0.45)]">
      <GoogleG className="h-8 w-8" />
      <span className="leading-tight">
        <span className="block font-display text-[1.02rem] font-bold">House Pals on Google</span>
        <span className="flex items-center gap-1 text-[0.92rem]"><strong>{googleRating.score}</strong><Star className="h-4 w-4 text-star" /><span>from {googleRating.count} reviews</span></span>
      </span>
      <NewTab />
    </a>
  );
}

/** Business card for the Google profile. The whole card opens the profile. */
export function RatingPanel({ className = "" }: { className?: string }) {
  return (
    <div className={`group relative rounded-card bg-white p-7 shadow-[0_14px_40px_-22px_rgb(25_29_32/0.4)] transition-shadow hover:shadow-[0_20px_46px_-20px_rgb(25_29_32/0.5)] sm:p-9 ${className}`}>
      <div className="flex items-center gap-4 border-b border-rule pb-6">
        <Image src={logo} alt="" sizes="80px" quality={80} className="h-16 w-auto shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="font-display text-[1.7rem] font-extrabold leading-tight tracking-[-0.025em]">
            <a href={site.googleProfile} target="_blank" rel="noopener" className="decoration-pink decoration-[3px] underline-offset-4 after:absolute after:inset-0 after:rounded-card group-hover:underline">House Pals<span className="sr-only"> on Google</span><NewTab /></a>
          </p>
          <p className="text-[0.98rem] text-ink-soft">House cleaning service</p>
        </div>
        <GoogleG className="h-9 w-9 shrink-0" />
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
        <span className="font-display text-[3.75rem] font-extrabold leading-none tracking-[-0.04em]">{googleRating.score}</span>
        <div><ScoreStars /><p className="mt-1 text-[0.98rem] text-ink-soft">{googleRating.count} Google reviews, {googleRating.checked}</p></div>
      </div>
      <span aria-hidden="true" className="btn mt-6 w-full group-hover:bg-action-dark">View House Pals on Google</span>
    </div>
  );
}
