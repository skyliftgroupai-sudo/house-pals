import Link from "next/link";
import { notFound } from "next/navigation";
import { DataTable } from "@/components/Blocks";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { Rich } from "@/components/Rich";
import { Crumbs, CtaBand, FaqList } from "@/components/Sections";
import { getPost, posts } from "@/content/posts";
import type { PostNode } from "@/content/types";
import { pageMeta } from "@/lib/metadata";
import { postSchema } from "@/lib/schema";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const a = getPost((await params).slug);
  return a ? pageMeta({ path: `/blog/${a.slug}/`, title: a.seo.title, description: a.seo.description, type: "article", article: { publishedTime: a.published, modifiedTime: a.modified } }) : {};
}

const day = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

function Node({ n }: { n: PostNode }) {
  switch (n.t) {
    case "h2": return <h2 className="!mt-12 !text-[clamp(1.6rem,1.3rem+1vw,2.1rem)]">{n.text}</h2>;
    case "h3": return <h3 className="!mt-8">{n.text}</h3>;
    case "p": return <p><Rich text={n.text} /></p>;
    case "ul": return <ul className="ticks space-y-2">{n.items.map((i) => <li key={i}><Rich text={i} /></li>)}</ul>;
    case "ol": return <ol className="list-decimal space-y-2 pl-6 marker:font-bold marker:text-action">{n.items.map((i) => <li key={i} className="pl-1"><Rich text={i} /></li>)}</ol>;
    case "table": return <DataTable cols={n.cols} rows={n.rows} caption={n.caption} />;
  }
}

export default async function PostPage({ params }: Props) {
  const a = getPost((await params).slug);
  if (!a) notFound();
  const trail: [string, string][] = [["Home", "/"], ["Cleaning Advice", "/blog/"], [a.h1, `/blog/${a.slug}/`]];
  return (
    <>
      <article>
        <header className="tone-blush"><div className="wrap pb-10 pt-6 lg:pb-14">
          <Crumbs trail={trail} />
          <div className="max-w-4xl pt-7 lg:pt-10"><h1>{a.h1}</h1><p className="mt-5 text-ink-soft">By House Pals. Published <time dateTime={a.published}>{day(a.published)}</time>{a.modified !== a.published && <>, updated <time dateTime={a.modified}>{day(a.modified)}</time></>}</p></div>
        </div></header>
        <div className="tone-white"><div className="wrap grid gap-x-16 gap-y-10 pb-16 pt-9 lg:grid-cols-[1.75fr_1fr] lg:pb-24">
          <div className="rich max-w-[44rem] space-y-5 text-[1.12rem]">
            <p className="rounded-card bg-blush px-6 py-5 font-medium">{a.answer}</p>
            {a.body.map((n, i) => <Node key={i} n={n} />)}
            {a.faqs && <><h2 className="!mt-12 !text-[clamp(1.6rem,1.3rem+1vw,2.1rem)]">Common Questions</h2><FaqList items={a.faqs} /></>}
          </div>
          <aside className="self-start lg:sticky lg:top-32">
            <Photo name={a.photo} sizes="(min-width:1024px) 420px, 92vw" className="hidden aspect-[4/3] w-full rounded-card lg:block" />
            <div className="mt-5 rounded-card bg-sage p-7"><p className="font-display text-xl font-bold">{a.next.text}</p><p className="mt-3"><Link href={a.next.href} className="link">{a.next.label}</Link></p></div>
            <p className="mt-9 font-semibold">Keep reading</p>
            <ul className="mt-2 space-y-2">{a.related.map((r) => <li key={r}><Link href={`/blog/${r}/`} className="link">{getPost(r)!.h1}</Link></li>)}</ul>
          </aside>
        </div></div>
      </article>
      <CtaBand h2="Rather Have Us Do It?" text="Tell us about the place and we’ll give you a free quote." kind="both" />
      <JsonLd data={postSchema(a, trail)} />
    </>
  );
}
