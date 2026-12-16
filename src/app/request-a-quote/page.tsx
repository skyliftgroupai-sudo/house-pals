import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { Crumbs, PullQuote } from "@/components/Sections";
import { residential } from "@/content/services";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { pageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const p = corePages.quote;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["Request a Quote", p.path]];

export default function QuotePage() {
  return (
    <>
      <section className="tone-blush">
        <div className="wrap pt-6"><Crumbs trail={trail} /></div>
        <div className="wrap grid gap-x-16 gap-y-8 pb-16 pt-7 lg:grid-cols-[1fr_1.25fr] lg:pb-24 lg:pt-10">
          <div>
            <h1>{p.h1}</h1>
            <p className="lead mt-5">Tell us a little about the place. We’ll get back to you to talk it through and give you a price.</p>
            <div className="mt-10 hidden lg:block"><Aside /></div>
          </div>
          <div id="quote" className="scroll-mt-28 rounded-[28px] bg-white p-5 shadow-[0_20px_50px_-28px_rgb(25_29_32/0.4)] sm:p-9">
            <h2 className="mb-6 !text-[1.75rem]">Your Details</h2>
            <QuoteForm services={residential.map((s) => ({ value: s.slug, label: s.name }))} phone={site.phone} phoneHref={site.phoneHref} />
          </div>
          <div className="lg:hidden"><Aside /></div>
        </div>
      </section>
      <section className="tone-white band-sm"><div className="wrap"><h2 className="sr-only">From a Customer</h2><PullQuote review="mariah" className="mx-auto max-w-4xl" /></div></section>
      <JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, trail })} />
    </>
  );
}

function Aside() {
  return (
    <>
      <p className="font-display text-xl font-bold">What happens next</p>
      <ol className="mt-4 space-y-4">
        {["We read your request and call or email you.", "We go over the details, and look at the space if the job calls for it.", "You get a price. Say yes and we’ll agree on a date. Say no and that’s fine too."].map((t, i) => (
          <li key={t} className="flex gap-4"><span aria-hidden="true" className="font-display text-2xl font-extrabold leading-tight text-action">{i + 1}</span><span>{t}</span></li>
        ))}
      </ol>
      <p className="mt-9 border-t border-[#f2c4d5] pt-6">Prefer to talk? Call <a href={site.phoneHref} className="link whitespace-nowrap">{site.phone}</a><br /><span className="text-ink-soft">{site.hours}</span></p>
    </>
  );
}
