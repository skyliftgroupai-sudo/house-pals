import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { pageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const p = corePages.cfr;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["Cleaning for a Reason", p.path]];
const cfr = "https://cleaningforareason.org/";

export default function CfrPage() {
  return (
    <>
      <PageHead trail={trail} h1={p.h1} lead="House Pals is a partner of Cleaning for a Reason, a nonprofit that matches people in cancer treatment with local cleaners. The cleaning costs them nothing." />
      <section className="mt-8 bg-blush">
        <div className="wrap band grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <h2>What Is Cleaning for a Reason?</h2>
          <div className="space-y-5 text-[1.12rem]">
            <p>Cleaning for a Reason was founded in 2006. It works with professional cleaning companies across the United States and Canada, who donate their time to clean the homes of cancer patients.</p>
            <p>The organization handles applications and matches each patient with a participating company nearby. House Pals is one of those companies on the Peninsula.</p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="max-w-xl">How to Apply for a Free Cleaning</h2>
          <ol className="mt-9 grid gap-9 md:grid-cols-3">
            {[["Apply with the nonprofit", "Applications go through Cleaning for a Reason, not through House Pals. Use the form on their website."], ["They check and match", "Their team confirms eligibility and looks for a partner company that covers the patient’s area."], ["The cleaning is arranged", "The program offers two free general cleanings, one a month for two months, when a partner is available."]].map(([h, t], i) => (
              <li key={h} className="border-t-[5px] border-ink pt-5"><span aria-hidden="true" className="font-display text-[2.5rem] font-extrabold leading-none text-action">{i + 1}</span><h3 className="mt-3">{h}</h3><p className="mt-2 text-ink-soft">{t}</p></li>
            ))}
          </ol>
          <p className="mt-10"><a href={cfr} rel="noopener" className="btn">Visit Cleaning for a Reason</a></p>
          <p className="mt-4 max-w-2xl text-[0.98rem] text-ink-soft">Rules and availability are set by the nonprofit and can change. Their website has the current details.</p>
        </div>
      </section>
      <section className="band-sm bg-mist">
        <div className="wrap grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <h2>Not Sure Where to Start?</h2>
          <p className="text-[1.12rem]">If you’re asking for yourself or someone close to you, you’re welcome to call us at <a href={site.phoneHref} className="link whitespace-nowrap">{site.phone}</a>. We’ll point you to the right form. You can read more about <Link href="/about/" className="link">House Pals</Link> too.</p>
        </div>
      </section>
      <JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, trail, about: { "@type": "NGO", name: "Cleaning for a Reason", url: cfr } })} />
    </>
  );
}
