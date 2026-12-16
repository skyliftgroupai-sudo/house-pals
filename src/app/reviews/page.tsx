import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { CtaBand } from "@/components/Sections";
import { reviews, type ReviewKey } from "@/content/reviews";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { pageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const p = corePages.reviews;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["Reviews", p.path]];

const Full = ({ k }: { k: ReviewKey }) => (
  <figure className="break-inside-avoid pb-10">
    <div className="border-t-[3px] border-ink pt-5">
      <blockquote><p>{reviews[k].full}</p></blockquote>
      <figcaption className="mt-4"><span className="font-semibold">{reviews[k].name}</span><br /><span className="text-ink-soft">{reviews[k].about}</span></figcaption>
    </div>
  </figure>
);

export default function ReviewsPage() {
  const keys = Object.keys(reviews) as ReviewKey[];
  const home = keys.filter((k) => reviews[k].kind === "home"), building = keys.filter((k) => reviews[k].kind === "building");
  return (
    <>
      <PageHead trail={trail} h1={p.h1} lead="In their own words, spelling included. Two of these customers have used House Pals for more than ten years." />
      <section className="mt-8 bg-blush">
        <figure className="wrap band">
          <blockquote className="max-w-5xl font-display text-[clamp(1.5rem,1.1rem+1.8vw,2.5rem)] font-semibold leading-[1.25] tracking-[-0.02em]"><p>“{reviews.jackie.short}”</p></blockquote>
          <figcaption className="mt-6"><span className="font-semibold">{reviews.jackie.name}</span><br /><span className="text-ink-soft">{reviews.jackie.about}</span></figcaption>
        </figure>
      </section>
      <section className="band">
        <div className="wrap"><h2>Home Cleaning Reviews</h2><div className="mt-9 gap-14 md:columns-2">{home.map((k) => <Full key={k} k={k} />)}</div></div>
      </section>
      <section className="band-sm bg-mist">
        <div className="wrap"><h2>Building and Office Cleaning Reviews</h2><div className="mt-9 gap-14 md:columns-2">{building.map((k) => <Full key={k} k={k} />)}</div></div>
      </section>
      <section className="band-sm">
        <div className="wrap grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <h2>Read or Leave a Review</h2>
          <p>We’re also on <a className="link" href={site.social.google} rel="noopener">Google</a> and <a className="link" href={site.social.yelp} rel="noopener">Yelp</a>. If we’ve cleaned for you, a few honest lines there help your neighbors decide.</p>
        </div>
      </section>
      <CtaBand h2="See for Yourself" text="Ask for a quote and tell us what your place needs." kind="both" />
      <JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, trail })} />
    </>
  );
}
