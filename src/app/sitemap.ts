import type { MetadataRoute } from "next";
import { indexablePaths } from "@/lib/pages";
import { abs } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.map((p) => ({ url: abs(p.path), lastModified: p.modified }));
}
