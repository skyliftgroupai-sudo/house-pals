"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { Phone } from "./icons";

/** Fixed call/quote bar on phones. Hidden on form pages, where it would cover the fields. */
export function MobileBar() {
  const path = usePathname();
  if (/^\/(request-a-quote|contact|thank-you)\//.test(path)) return null;
  return (
    <nav aria-label="Call or get a quote" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-rule bg-white p-2 md:hidden">
      <a href={site.phoneHref} className="btn-line !py-3"><Phone />Call</a>
      <Link href="/request-a-quote/" data-cta="mobile-bar" className="btn !py-3">Get a quote</Link>
    </nav>
  );
}
