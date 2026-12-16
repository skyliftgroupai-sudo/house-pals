import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { CtaBand, FridgeCompare } from "@/components/Sections";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { pageSchema } from "@/lib/schema";

const p = corePages.gallery;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["Photos", p.path]];

export default function GalleryPage() {
  return (
    <>
      <PageHead trail={trail} h1={p.h1} lead="Everything on this page was photographed by House Pals on the job. There are no stock images here." />
      <section className="band-sm">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <FridgeCompare />
          <div><h2>A Refrigerator, Before and After</h2><p className="mt-5 text-[1.12rem] text-ink-soft">Spills under the drawers and crumbs on the rails, then clear shelves and clean bins. Drag the handle to compare.</p><p className="mt-5"><Link href="/services/deep-cleaning/" className="link">About deep cleaning</Link></p></div>
        </div>
      </section>
      <section className="on-dark bg-ink text-white">
        <div className="grid lg:grid-cols-[1.4fr_1fr]">
          <Photo name="walkway" sizes="(min-width:1024px) 58vw, 100vw" className="h-[22rem] w-full lg:h-[40rem]" />
          <div className="self-center px-5 py-12 sm:px-10 lg:px-16"><h2>A Building Entry</h2><p className="mt-5 text-[1.12rem] text-white/80">Polished stone, wood paneling and a lot of plants. An entry like this shows dust and footprints fast, so it needs a steady schedule.</p><p className="mt-5"><Link href="/services/hoa-cleaning/" className="link">About common area cleaning</Link></p></div>
        </div>
      </section>
      <section className="band">
        <div className="wrap grid gap-12 md:grid-cols-2 lg:gap-16">
          <div><Photo name="vacant" sizes="(min-width:768px) 48vw, 92vw" className="aspect-[4/3] w-full rounded-card" /><h2 className="mt-6 !text-[1.75rem]">A Vacant Apartment</h2><p className="mt-3 text-ink-soft">An empty unit after cleaning. <Link href="/services/vacancy-turnover-cleaning/" className="link">About turnover cleaning</Link></p></div>
          <div className="md:mt-24"><Photo name="bathtub" sizes="(min-width:768px) 48vw, 92vw" className="aspect-[4/3] w-full rounded-card" /><h2 className="mt-6 !text-[1.75rem]">A Tub and Tile Surround</h2><p className="mt-3 text-ink-soft">After scrubbing. <Link href="/services/move-in-move-out-cleaning/" className="link">About move-out cleaning</Link></p></div>
        </div>
      </section>
      <CtaBand h2="Got Something That Needs This?" text="Send us the details. The quote is free." kind="both" />
      <JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, trail, image: "fridgeAfter" })} />
    </>
  );
}
