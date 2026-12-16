import Link from "next/link";
import { HouseFrame } from "@/components/HouseFrame";
import { JsonLd } from "@/components/JsonLd";
import { Crumbs, CtaBand, PullQuote } from "@/components/Sections";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { pageSchema } from "@/lib/schema";
import { ids, site } from "@/lib/site";

const p = corePages.founder;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["About", "/about/"], ["Our Founder", p.path]];

export default function FounderPage() {
  return (
    <>
      <section className="overflow-hidden border-b-[12px] border-ink">
        <div className="wrap pt-6"><Crumbs trail={trail} /></div>
        <div className="wrap grid items-end gap-8 pt-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="lg:pb-24"><h1>{p.h1}</h1><p className="lead mt-5 max-w-xl">Vickie found out early that she loved to clean. In 1994 she turned it into House Pals, and she’s run the company from San Bruno ever since.</p></div>
          <HouseFrame name="vickie" priority sizes="(min-width:1024px) 560px, 88vw" position="object-[35%_30%]" className="mx-auto max-w-[28rem] lg:max-w-none" />
        </div>
      </section>
      <section className="band">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="max-w-2xl space-y-12">
            <div><h2>It Started in Millbrae</h2><p className="mt-5 text-[1.12rem]">When she was young, Vickie cleaned her family’s home in Millbrae. Plenty of people would call that a chore. She enjoyed it enough to make a living from it.</p></div>
            <div><h2>What She Does Today</h2><p className="mt-5 text-[1.12rem]">Vickie owns and runs House Pals. Customers mention her by name in their reviews, and some describe her coming out to see the job and give the estimate.</p><p className="mt-5 text-[1.12rem]">Her company looks after homes, <Link href="/services/property-management-cleaning/" className="link">managed buildings</Link> and <Link href="/services/office-cleaning/" className="link">offices</Link> in five neighboring cities.</p></div>
            <div><h2>Away From Work</h2><p className="mt-5 text-[1.12rem]">Vickie lives in San Bruno. She loves music, festivals, travel and dancing. The dog in the photo speaks for itself.</p></div>
          </div>
          <div className="self-start border-t-[5px] border-ink bg-mist p-7 lg:sticky lg:top-32">
            <h2 className="!text-[1.5rem]">Want to Talk to Vickie?</h2>
            <p className="mt-3">Call the office and ask for her.</p>
            <p className="mt-4 font-display text-2xl font-bold"><a href={site.phoneHref} className="hover:text-action">{site.phone}</a></p>
            <p className="mt-1 text-ink-soft">{site.hours}</p>
          </div>
        </div>
      </section>
      <section className="band-sm bg-blush"><div className="wrap"><h2 className="sr-only">What Customers Say</h2><PullQuote review="mariah" className="max-w-4xl" /><p className="mt-6"><Link href="/reviews/" className="link">More from our customers</Link></p></div></section>
      <div className="bg-blush"><CtaBand h2="Have Vickie’s Team Take a Look" text="The consultation is free, and so is the quote." kind="both" /></div>
      <JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, type: "ProfilePage", trail, image: "vickie", about: { "@id": ids.founder }, extra: { mainEntity: { "@id": ids.founder } } })} />
    </>
  );
}
