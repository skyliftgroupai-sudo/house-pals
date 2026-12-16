import { Rich } from "./Rich";
import { PageHead } from "./PageHead";

export function Legal({ trail, h1, updated, sections }: { trail: [string, string][]; h1: string; updated: string; sections: { h2: string; body: string[]; list?: string[] }[] }) {
  return (
    <>
      <PageHead trail={trail} h1={h1} />
      <div className="wrap rich max-w-3xl space-y-10 pb-20 pt-12 lg:ml-[max(1.25rem,calc((100vw-81rem)/2))]">
        <p className="text-ink-soft">Last updated {updated}</p>
        {sections.map((s) => (
          <section key={s.h2}><h2 className="!text-[1.6rem]">{s.h2}</h2><div className="mt-3 space-y-4">{s.body.map((t) => <p key={t}><Rich text={t} /></p>)}{s.list && <ul className="ticks space-y-2">{s.list.map((i) => <li key={i}>{i}</li>)}</ul>}</div></section>
        ))}
      </div>
    </>
  );
}
