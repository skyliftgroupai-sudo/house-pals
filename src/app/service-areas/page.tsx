import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { CtaBand, PeninsulaLine } from "@/components/Sections";
import { areaPath, areas } from "@/content/areas";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { listOf, pageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const p = corePages.areas;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["Service Areas", p.path]];

export default function AreasPage() {
  return (
    <>
      <PageHead trail={trail} h1={p.h1} lead="Our base is San Bruno. We stay close to it, so the drive is short and we know the streets." />
      <section className="tone-sage band-sm">
        <div className="wrap">
          <h2 className="sr-only">Cities We Serve</h2>
          <PeninsulaLine notes={Object.fromEntries(areas.map((a) => [a.slug, a.zips.includes("ZIP") ? "ZIP codes across the city" : `ZIP ${a.zips}`]))} />
        </div>
      </section>
      <section className="tone-white band">
        <div className="wrap">
          <h2 className="max-w-xl">What We Clean in Each City</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            {areas.map((a, i) => (
              <article key={a.slug} className={`card group relative flex flex-col overflow-hidden !p-0 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "md:col-span-2" : ""}`}>
                <div className="overflow-hidden"><Photo name={a.hero} alt="" sizes="(min-width:1024px) 640px, (min-width:768px) 48vw, 92vw" className="aspect-[16/9] w-full transition-transform duration-300 group-hover:scale-105" /></div>
                <div className="flex flex-1 flex-col p-7">
                <h3 className="!text-[1.6rem]">{a.city}, CA</h3>
                <p className="mt-2 flex-1 text-ink-soft">{a.lead}</p>
                <p className="mt-5"><Link href={areaPath(a.slug)} className="link after:absolute after:inset-0">Cleaning in {a.city}</Link></p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="tone-blush band-sm">
        <div className="wrap grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <h2>Just Outside These Cities?</h2>
          <p className="text-[1.12rem]">Call <a className="link whitespace-nowrap" href={site.phoneHref}>{site.phone}</a> and give us the address. We’d sooner tell you straight away whether we can help than have you guess from a map.</p>
        </div>
      </section>
      <div className="bg-blush"><CtaBand h2="Get a Quote for Your Address" text="All we need is a ZIP code and a few details about the place." kind="both" /></div>
      <JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, type: "CollectionPage", trail, extra: listOf.areas() })} />
    </>
  );
}
