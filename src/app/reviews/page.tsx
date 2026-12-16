import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { GoogleCard, RatingPanel, Who } from "@/components/Reviews";
import { Crumbs, CtaBand } from "@/components/Sections";
import type { GoogleReviewKey } from "@/content/google-reviews";
import { reviews, type ReviewKey } from "@/content/reviews";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { pageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const p = corePages.reviews;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["Reviews", p.path]];

// Grouped by length so the three columns end level. Patty's review is featured above them.
const google: GoogleReviewKey[][] = [["louise", "bretForeman", "david"], ["jamie", "krisNewton"], ["peter", "rich", "charles", "vicki"]];
// Bret F. and kris n. also wrote on Google, so their newer reviews are shown instead
const earlier: ReviewKey[] = ["mariah", "mike", "bob", "jackie", "tammi", "keith", "angeli"];

export default function ReviewsPage() {
  return (
    <>
      <section className="tone-blush">
        <div className="wrap pb-12 pt-6 lg:pb-16">
          <Crumbs trail={trail} />
          <div className="grid items-center gap-9 pt-7 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:pt-9">
            <div>
              <h1>{p.h1}</h1>
              <p className="lead mt-5 max-w-xl">One of these customers wrote after almost twenty years with us. Here’s what people say about House Pals, in their own words.</p>
            </div>
            <RatingPanel />
          </div>
        </div>
      </section>

      <section className="tone-white band">
        <div className="wrap grid items-center gap-9 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
          <div>
            <Photo name="apartment" sizes="(min-width:1024px) 520px, 92vw" className="aspect-[4/3] w-full rounded-card lg:aspect-[4/5]" />
          </div>
          <div><h2 className="mb-7">From Complaints to Booming Business</h2><GoogleCard k="patty" feature /></div>
        </div>
      </section>

      <section className="tone-sage band">
        <div className="wrap">
          <h2>What People Say on Google</h2>
          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {google.map((col, i) => <div key={col[0]} className={i === 2 ? "grid gap-5 md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:grid-cols-1" : "flex flex-col gap-5"}>{col.map((k) => <GoogleCard key={k} k={k} className="grow" />)}</div>)}
          </div>
        </div>
      </section>

      <section className="tone-white band">
        <div className="wrap">
          <div className="max-w-2xl"><h2>More From Our Customers</h2><p className="mt-4 text-ink-soft">Highlights from reviews sent to House Pals over the years.</p></div>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            {earlier.map((k, i) => (
              <figure key={k} className={`card flex flex-col justify-between gap-6 ${i < 4 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 6 ? "md:col-span-2 lg:col-span-2" : ""} ${i % 3 === 1 ? "!bg-sage" : ""}`}>
                <blockquote className="text-[1.1rem] font-medium leading-relaxed"><p>“{reviews[k].short}”</p></blockquote>
                <Who name={reviews[k].name} about={reviews[k].about} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="tone-blush band-sm">
        <div className="wrap max-w-3xl text-center">
          <h2>Have We Cleaned for You?</h2>
          <p className="lead mt-4">A few honest lines help your neighbors decide. Good or bad, we want to hear it.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a className="btn" href={site.googleProfile} target="_blank" rel="noopener">Review House Pals on Google</a>
            <a className="btn-line" href={site.social.yelp} rel="noopener">Find us on Yelp</a>
          </div>
        </div>
      </section>
      <CtaBand over="bg-blush" h2="See for Yourself" text="Ask for a quote and tell us what your place needs." kind="both" />
      <JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, trail })} />
    </>
  );
}
