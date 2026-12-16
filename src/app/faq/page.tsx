import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { CtaBand, FaqList } from "@/components/Sections";
import { faqGroups } from "@/content/faqs";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { pageSchema } from "@/lib/schema";

const p = corePages.faq;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["FAQ", p.path]];

export default function FaqPage() {
  return (
    <>
      <PageHead trail={trail} h1={p.h1} lead="Short answers to what people ask us before a first cleaning." />
      <div className="tone-white"><div className="wrap band-sm grid gap-10 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
        <nav aria-label="Question topics" className="self-start lg:sticky lg:top-32">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 lg:block">{faqGroups.map((g) => <li key={g.id}><a href={`#${g.id}`} className="link inline-block py-1.5">{g.h2}</a></li>)}</ul>
        </nav>
        <div className="space-y-14">{faqGroups.map((g) => <section key={g.id} id={g.id} className="scroll-mt-28"><h2 className="mb-5 !text-[1.9rem]">{g.h2}</h2><FaqList items={g.items} /></section>)}</div>
      </div>
      </div><CtaBand over="bg-white" h2="Still Have a Question?" text="Call us, or put it in the notes when you ask for a quote." kind="both" />
      <JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, trail, faqs: faqGroups.flatMap((g) => g.items) })} />
    </>
  );
}
