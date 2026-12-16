import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { DataTable } from "@/components/Blocks";
import { CtaBand } from "@/components/Sections";
import { commercial, residential, servicePath } from "@/content/services";
import type { Service } from "@/content/types";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { listOf, pageSchema } from "@/lib/schema";

const p = corePages.services;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["Services", p.path]];

function List({ items, dark }: { items: Service[]; dark?: boolean }) {
  const line = "border-white/20";
  return (
    <ul className={dark ? `border-b ${line}` : "space-y-3"}>
      {items.map((s) => (
        <li key={s.slug} className={`group relative ${dark ? `border-t ${line} py-5` : "card !py-5"}`}>
          <h3><Link href={servicePath(s.slug)} className="decoration-pink decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{s.name}</Link></h3>
          <p className={`mt-1 ${dark ? "text-white/75" : "text-ink-soft"}`}>{s.lead}</p>
        </li>
      ))}
    </ul>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHead trail={trail} h1={p.h1} lead="Thirteen services, one local company. Pick the closest match. If you’re between two, describe the job and we’ll sort it out." />
      <section className="tone-white band-sm">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
          <h2>Which Cleaning Do You Need?</h2>
          <div className="card !py-4"><DataTable caption="Which cleaning service fits your situation" cols={["Your situation", "Start with", "How often"]} rows={[
            ["The house is in fair shape and needs regular care", "House cleaning or recurring cleaning", "Weekly to monthly"],
            ["It’s been months, or dirt has built up", "Deep cleaning", "Once, then a lighter routine"],
            ["You’re getting keys or giving them back", "Move-in or move-out cleaning", "Once"],
            ["You manage a building or sit on an HOA board", "Property management or HOA cleaning", "Weekly or as scheduled"],
            ["A tenant has left", "Vacancy and turnover cleaning", "Per unit"],
            ["You run an office, shop, clinic or school", "Office or commercial cleaning", "Daily to monthly"],
          ]} /></div>
        </div>
      </section>
      <section id="residential" className="tone-sage band scroll-mt-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div><h2>Residential Cleaning</h2><Photo name="teamKitchen" sizes="(min-width:1024px) 520px, 92vw" className="mt-7 aspect-[5/4] w-full rounded-card" /></div>
          <List items={residential} />
        </div>
      </section>
      <section id="commercial" className="on-dark scroll-mt-20 bg-ink text-white">
        <div className="wrap band grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div className="order-2 lg:order-1"><List items={commercial} dark /></div>
          <div className="order-1 lg:order-2">
            <h2>Commercial and Property Cleaning</h2>
            <Photo name="walkway" sizes="(min-width:1024px) 520px, 92vw" className="mt-7 aspect-[5/4] w-full rounded-card" />
            <p className="mt-3 text-[0.95rem] text-white/75">A building entry we clean. House Pals photo.</p>
            <Link href="/request-a-quote/?type=commercial#quote" data-cta="services-commercial" className="btn-light mt-7">Request a commercial quote</Link>
          </div>
        </div>
      </section>
      <div className="bg-ink"><CtaBand h2="Tell Us About the Job" text="We’ll recommend a service and give you a price. No obligation." kind="both" /></div>
      <JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, type: "CollectionPage", trail, image: "teamKitchen", extra: listOf.services() })} />
    </>
  );
}
