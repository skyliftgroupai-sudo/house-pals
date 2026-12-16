import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { CtaBand } from "@/components/Sections";
import { posts } from "@/content/posts";
import { pageMeta } from "@/lib/metadata";
import { corePages } from "@/lib/pages";
import { listOf, pageSchema } from "@/lib/schema";

const p = corePages.blog;
export const metadata = pageMeta(p);
const trail: [string, string][] = [["Home", "/"], ["Cleaning Advice", p.path]];

export default function BlogPage() {
  const [first, ...rest] = posts;
  return (
    <>
      <PageHead trail={trail} h1={p.h1} lead="Checklists and plain answers for homes, rentals and shared buildings." />
      <section className="tone-white band-sm">
        <div className="wrap">
          <article className="card group relative grid gap-7 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-12 lg:!p-6">
            <Photo name={first.photo} alt="" priority sizes="(min-width:1024px) 700px, 92vw" className="aspect-[16/10] w-full rounded-card" />
            <div><h2><Link href={`/blog/${first.slug}/`} className="after:absolute after:inset-0 group-hover:text-action">{first.h1}</Link></h2><p className="mt-4 text-[1.12rem] text-ink-soft">{first.excerpt}</p></div>
          </article>
          <ul className="mt-5 space-y-4">
            {rest.map((a) => (
              <li key={a.slug} className="group relative grid grid-cols-[6.5rem_1fr] items-center gap-5 card !bg-sage !p-4 sm:!p-5 sm:grid-cols-[14rem_1fr] sm:gap-10">
                <Photo name={a.photo} alt="" sizes="224px" className="aspect-[4/3] w-full rounded-card" />
                <div><h2 className="!text-[clamp(1.2rem,1rem+1vw,1.75rem)]"><Link href={`/blog/${a.slug}/`} className="after:absolute after:inset-0 group-hover:text-action">{a.h1}</Link></h2><p className="mt-2 text-ink-soft">{a.excerpt}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand over="bg-white" h2="Rather Have Us Do It?" text="Tell us about the place and we’ll give you a free quote." kind="both" />
      <JsonLd data={pageSchema({ path: p.path, name: p.h1, description: p.description, type: "CollectionPage", trail, extra: listOf.posts(posts) })} />
    </>
  );
}
