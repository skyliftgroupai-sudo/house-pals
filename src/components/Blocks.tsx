import type { Block } from "@/content/types";
import { Photo } from "./Photo";
import { Rich } from "./Rich";
import { FridgeCompare, PullQuote } from "./Sections";

/** Below 640px each table row becomes a labeled stack, so nothing scrolls sideways. */
export function DataTable({ cols, rows, caption }: { cols: readonly string[]; rows: readonly (readonly string[])[]; caption: string }) {
  return (
    <table className="block w-full border-collapse text-left text-[1.02rem] sm:table">
      <caption className="sr-only">{caption}</caption>
      <thead className="hidden sm:table-header-group">
        <tr className="border-b-[3px] border-ink">{cols.map((c, i) => <th key={i} scope="col" className="py-3 pr-6 align-bottom font-display text-[1.08rem] font-bold">{c}</th>)}</tr>
      </thead>
      <tbody className="block sm:table-row-group">
        {rows.map((r) => (
          <tr key={r[0]} className="block border-b border-rule py-4 sm:table-row sm:py-0">
            {r.map((cell, i) => i === 0
              ? <th key={i} scope="row" className="block pr-6 font-semibold sm:table-cell sm:py-4 sm:align-top">{cell}</th>
              : <td key={i} className="block pr-6 text-ink-soft sm:table-cell sm:py-4 sm:align-top"><span className="font-medium text-ink sm:hidden">{cols[i]}: </span>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const colsFor = (n: number) => (n % 4 === 0 ? "lg:grid-cols-4" : n % 3 === 0 || n === 5 ? "lg:grid-cols-3" : "lg:grid-cols-2");

const cycle = ["tone-white", "tone-blush", "tone-white", "tone-sage"];
/** Gives each block a background that differs from its neighbors. Dark blocks keep their own. */
export function tonesFor(blocks: readonly Block[]) {
  let n = 0;
  const tones = blocks.map((b) => (b.type === "scope" ? "bg-ink" : cycle[n++ % 4]));
  return { tones, next: () => cycle[n++ % 4] };
}

export function BlockView({ b, tone }: { b: Block; tone: string }) {
  switch (b.type) {
    case "intro":
      return (
        <section className={`band-sm ${tone}`}>
          {b.aside ? (
            <div className="wrap grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
              <div><h2 className="max-w-2xl">{b.h2}</h2><div className="rich mt-6 max-w-2xl space-y-5">{b.body.map((t) => <p key={t}><Rich text={t} /></p>)}</div></div>
              <div className="card self-center"><h3>{b.aside.h3}</h3><ul className="ticks mt-4 space-y-2.5">{b.aside.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
            </div>
          ) : (
            <div className="wrap grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16"><h2>{b.h2}</h2><div className="rich space-y-5 text-[1.12rem]">{b.body.map((t) => <p key={t}><Rich text={t} /></p>)}</div></div>
          )}
        </section>
      );
    case "checklist":
      return (
        <section className={`band-sm ${tone}`}>
          <div className="wrap">
            <div className="max-w-2xl"><h2>{b.h2}</h2><p className="mt-4 text-ink-soft">{b.lead}</p></div>
            <div className={`mt-9 grid gap-4 sm:grid-cols-2 lg:gap-5 ${colsFor(b.groups.length)}`}>
              {b.groups.map((g) => (
                <div key={g.h3} className="card"><h3>{g.h3}</h3><ul className="ticks mt-3 space-y-2 text-[1.02rem] leading-snug">{g.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
              ))}
            </div>
            {b.note && <p className="mt-9 max-w-2xl font-medium">{b.note}</p>}
          </div>
        </section>
      );
    case "compare":
      return (
        <section className={`band-sm ${tone}`}>
          <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
            <div><h2>{b.h2}</h2><p className="mt-5 text-ink-soft">{b.lead}</p></div>
            <div><div className="card !py-4"><DataTable cols={b.cols} rows={b.rows} caption={b.h2} /></div>{b.after && <p className="rich mt-6"><Rich text={b.after} /></p>}</div>
          </div>
        </section>
      );
    case "steps":
      return (
        <section className={`band-sm ${tone}`}>
          <div className="wrap">
            <h2 className="max-w-2xl">{b.h2}</h2>{b.lead && <p className="mt-4 max-w-2xl text-ink-soft">{b.lead}</p>}
            <ol className={`mt-9 grid gap-4 sm:grid-cols-2 lg:gap-5 ${colsFor(b.items.length)}`}>
              {b.items.map((s, i) => (
                <li key={s.h3} className="card"><span aria-hidden="true" className="num">{i + 1}</span><div className="mt-4"><h3>{s.h3}</h3><p className="rich mt-2 text-ink-soft"><Rich text={s.text} /></p></div></li>
              ))}
            </ol>
          </div>
        </section>
      );
    case "split":
      return (
        <section className={`band-sm ${tone}`}>
          <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <figure className={b.flip ? "lg:order-2" : ""}>
              <Photo name={b.photo} sizes="(min-width:1024px) 590px, 92vw" className="aspect-[5/4] w-full rounded-card" />
              {b.caption && <figcaption className="mt-3 text-[0.95rem] text-ink-soft">{b.caption}</figcaption>}
            </figure>
            <div><h2>{b.h2}</h2><div className="rich mt-5 space-y-5">{b.body.map((t) => <p key={t}><Rich text={t} /></p>)}</div>{b.list && <ul className="ticks mt-5 space-y-2.5">{b.list.map((i) => <li key={i}>{i}</li>)}</ul>}</div>
          </div>
        </section>
      );
    case "points":
      return (
        <section className={`band-sm ${tone}`}>
          <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
            <div><h2>{b.h2}</h2>{b.lead && <p className="mt-5 text-ink-soft">{b.lead}</p>}</div>
            <div className="space-y-3">
              {b.items.map((i) => <div key={i.h3} className="card grid gap-x-8 gap-y-2 !py-5 sm:grid-cols-[1fr_1.8fr]"><h3>{i.h3}</h3><p className="rich text-ink-soft"><Rich text={i.text} /></p></div>)}
            </div>
          </div>
        </section>
      );
    case "scope":
      return (
        <section className="on-dark bg-ink text-white">
          <div className="wrap band-sm grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div>
              <h2>{b.h2}</h2><p className="mt-4 max-w-xl text-white/80">{b.lead}</p>
              <ul className="ticks mt-8 grid gap-x-8 gap-y-3 text-[1.08rem] sm:grid-cols-2">{b.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
            <figure className="self-center"><Photo name={b.photo} sizes="(min-width:1024px) 480px, 92vw" className="aspect-[4/3] w-full rounded-card" />{b.caption && <figcaption className="mt-3 text-[0.95rem] text-white/75">{b.caption}</figcaption>}</figure>
          </div>
        </section>
      );
    case "pricing":
      return (
        <section className={`band-sm ${tone}`}>
          <div className="wrap">
            <div className="grid gap-5 lg:grid-cols-[1fr_1.5fr] lg:gap-16"><h2>{b.h2}</h2><p className="text-[1.12rem]">{b.answer}</p></div>
            <div className={`mt-9 grid gap-4 sm:grid-cols-2 lg:gap-5 ${colsFor(b.factors.length)}`}>
              {b.factors.map((f) => <div key={f.h3} className="card !p-6"><h3 className="!text-[1.15rem]">{f.h3}</h3><p className="mt-1.5 text-[1.02rem] leading-snug text-ink-soft">{f.text}</p></div>)}
            </div>
          </div>
        </section>
      );
    case "exclusions":
      return (
        <section className={`band-sm ${tone}`}>
          <div className="wrap grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <h2>{b.h2}</h2>
            <div className="card"><p>{b.lead}</p><ul className="mt-5 list-disc space-y-2 pl-5 marker:text-ink-soft">{b.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
          </div>
        </section>
      );
    case "beforeAfter":
      return (
        <section className={`band-sm ${tone}`}>
          <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="lg:order-2"><h2>{b.h2}</h2><p className="mt-5 text-[1.12rem] text-ink-soft">{b.body}</p></div>
            <div className="mx-auto w-full max-w-[30rem]"><FridgeCompare /></div>
          </div>
        </section>
      );
    case "quote":
      return <section className={`band-sm ${tone}`}><div className="wrap"><PullQuote review={b.review} excerpt={b.excerpt} className="mx-auto max-w-4xl" /></div></section>;
  }
}
