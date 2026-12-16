import type { Metadata } from "next";
import { abs, INDEXABLE, site } from "./site";

export function pageMeta({ path, title, description, index = true, type = "website", article }: { path: string; title: string; description: string; index?: boolean; type?: "website" | "article"; article?: { publishedTime: string; modifiedTime: string } }): Metadata {
  const image = { url: abs("/og.jpg"), width: 1200, height: 630, alt: "House Pals, cleaning homes and buildings since 1994" };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: abs(path) },
    robots: INDEXABLE && index ? { index: true, follow: true, "max-image-preview": "large" } : { index: false, follow: index },
    openGraph: { type, url: abs(path), title, description, siteName: site.name, locale: "en_US", images: [image], ...article },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
