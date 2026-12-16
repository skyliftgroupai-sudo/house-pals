import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { CtaBand, FridgeCompare } from "@/components/Sections";
import type { PhotoKey } from "@/content/photos";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { listOf, pageSchema } from "@/lib/schema";

const p = corePages.gallery;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["Photos", p.path]];

const cards: { name: PhotoKey; h2: string; text: string; href: string; link: string }[] = [
  { name: "walkway", h2: "A Building Entry", text: "Polished stone, wood paneling and a lot of plants. An entry like this shows dust and footprints fast, so it needs a steady schedule.", href: "/services/hoa-cleaning/", link: "About common area cleaning" },
  { name: "vacant", h2: "A Vacant Apartment", text: "An empty unit after cleaning, ready for the next person to see it.", href: "/services/vacancy-turnover-cleaning/", link: "About turnover cleaning" },
  { name: "bathtub", h2: "A Tub and Tile Surround", text: "The tub, the tile and the grout lines after scrubbing.", href: "/services/move-in-move-out-cleaning/", link: "About move-out cleaning" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHead trail={trail} h1={p.h1} lead="Everything on this page was photographed by House Pals on the job. There are no stock images here." />
      <section className="tone-white band">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center">
            <h2>A Refrigerator, Before and After</h2>
            <p className="lead mt-4">Spills under the drawers and crumbs on the rails, then clear shelves and clean bins. Drag the handle to compare.</p>
          </div>
          <div className="mx-auto mt-9 max-w-[40rem]"><FridgeCompare /></div>
          <p className="mt-6 text-center"><Link href="/services/deep-cleaning/" className="btn-line">About deep cleaning</Link></p>
        </div>
      </section>
      <section className="tone-sage band">
        <div className="wrap grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <article key={c.name} className={`flex flex-col overflow-hidden rounded-card bg-white ${i === 0 ? "md:col-span-2 lg:col-span-1" : ""}`}>
              <Photo name={c.name} sizes="(min-width:1024px) 420px, (min-width:768px) 48vw, 92vw" className="aspect-[4/3] w-full" />
              <div className="flex flex-1 flex-col p-7">
                <h2 className="!text-[1.6rem]">{c.h2}</h2>
                <p className="mt-3 flex-1 text-ink-soft">{c.text}</p>
                <p className="mt-5"><Link href={c.href} className="link">{c.link}</Link></p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand over="bg-sage" h2="Got Something That Needs This?" text="Send us the details. The quote is free." kind="both" />
      <JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, type: "ImageGallery", trail, image: "fridgeAfter", extra: listOf.photos(["fridgeBefore", "fridgeAfter", ...cards.map((c) => c.name)]) })} />
    </>
  );
}
