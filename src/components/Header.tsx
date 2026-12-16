"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import type { NavGroup } from "@/lib/nav";
import { Chevron, Phone } from "./icons";

/** After a mouse click, drop focus so the outline does not stay on the menu item. Keyboard users keep theirs. */
const dropFocus = (e: MouseEvent<HTMLElement>) => { if (e.detail > 0) e.currentTarget.blur(); };

type Props = { nav: NavGroup[]; phone: string; phoneHref: string; brand: ReactNode };

export function Header({ nav, phone, phoneHref, brand }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [seen, setSeen] = useState(pathname);
  const root = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Close everything after navigation
  if (seen !== pathname) {
    setSeen(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (open) root.current?.querySelector<HTMLButtonElement>(`[data-menu="${open}"]`)?.focus();
      else if (mobile) toggle.current?.focus();
      setOpen(null);
      setMobile(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, mobile]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobile]);

  const current = (g: NavGroup) => (g.href ? pathname === g.href : g.items?.some((i) => i.href === pathname));

  return (
    <header ref={root} className="sticky top-0 z-40 border-b border-rule bg-white">
      <div className="mx-auto flex h-[4.5rem] w-[min(100%-2.5rem,81rem)] items-center justify-between gap-4 xl:h-[5.5rem] xl:gap-3">
        <Link href="/" aria-label="House Pals home" className="shrink-0">{brand}</Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {nav.map((g) => (
              <li key={g.label} className="relative"
                onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(g.items ? g.label : null)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen((o) => (o === g.label ? null : o)); }}>
                {g.href ? (
                  <Link href={g.href} aria-current={current(g) ? "page" : undefined} className="block whitespace-nowrap px-[0.3rem] py-3 text-[0.92rem] min-[1400px]:px-[0.45rem] min-[1400px]:text-[0.95rem] font-semibold 2xl:px-3 2xl:text-[1rem] hover:text-action underline-offset-8 decoration-2 aria-[current=page]:text-action aria-[current=page]:underline" onClick={dropFocus}>{g.label}</Link>
                ) : (
                  <>
                    <button type="button" data-menu={g.label} aria-expanded={open === g.label} aria-controls={`menu-${g.label.replace(/\W/g, "")}`}
                      onClick={(e) => setOpen(open === g.label && e.detail === 0 ? null : g.label)}
                      className={`flex cursor-pointer items-center gap-1 whitespace-nowrap px-[0.3rem] py-3 text-[0.92rem] min-[1400px]:px-[0.45rem] min-[1400px]:text-[0.95rem] font-semibold 2xl:px-3 2xl:text-[1rem] hover:text-action ${current(g) ? "text-action underline decoration-2 underline-offset-8" : ""}`}>
                      {g.label}
                      <Chevron className={`h-3 w-3 transition-transform ${open === g.label ? "rotate-180" : ""}`} />
                    </button>
                    <div id={`menu-${g.label.replace(/\W/g, "")}`} className={`absolute left-0 top-full w-max min-w-60 pt-3 ${open === g.label ? "visible" : "invisible"}`}>
                      <div className="rounded-card border border-rule bg-white py-3 shadow-[0_14px_30px_-12px_rgb(25_29_32/0.25)]">
                        <ul>
                          {g.items!.map((i) => (
                            <li key={i.href}>
                              <Link href={i.href} aria-current={pathname === i.href ? "page" : undefined} onClick={(e) => { dropFocus(e); setOpen(null); }} className="mx-2 block rounded-lg px-4 py-2 text-[1rem] font-medium hover:bg-blush hover:text-action aria-[current=page]:bg-blush aria-[current=page]:text-action">{i.label}</Link>
                            </li>
                          ))}
                        </ul>
                        {g.all && <Link href={g.all.href} onClick={() => setOpen(null)} className="mx-5 mt-2 block border-t border-rule pb-1 pt-3 text-[0.95rem] font-semibold text-action hover:underline">{g.all.label}</Link>}
                      </div>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4 xl:gap-3">
          <a href={phoneHref} className="hidden items-center gap-2 whitespace-nowrap font-display text-[1.02rem] font-bold hover:text-action md:flex"><Phone className="h-4 w-4 text-action xl:hidden min-[1400px]:block" />{phone}</a>
          <Link href="/request-a-quote/" data-cta="header" className="btn hidden whitespace-nowrap !px-4 xl:!px-3.5 min-[1400px]:!px-4 !py-3 sm:inline-flex">Request a Quote</Link>
          <a href={phoneHref} aria-label={`Call House Pals at ${phone}`} className="grid h-11 w-11 place-items-center rounded-full border border-rule text-action md:hidden"><Phone className="h-5 w-5" /></a>
          <button ref={toggle} type="button" aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile(!mobile)} className="grid h-11 w-11 place-items-center rounded-full border border-rule xl:hidden">
            <span className="sr-only">{mobile ? "Close menu" : "Open menu"}</span>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d={mobile ? "M5 5l14 14M19 5 5 19" : "M3 7h18M3 12h18M3 17h18"} /></svg>
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!mobile} className="fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto border-t border-rule bg-white xl:hidden">
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col pb-8 pt-2">
          <ul className="divide-y divide-rule">
            {nav.map((g) => (
              <li key={g.label}>
                {g.href ? (
                  <Link href={g.href} onClick={() => setMobile(false)} className="block py-4 font-display text-xl font-bold">{g.label}</Link>
                ) : (
                  <details className="group" name="mobile-nav">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-xl font-bold [&::-webkit-details-marker]:hidden">{g.label}<Chevron className="h-4 w-4 transition-transform group-open:rotate-180" /></summary>
                    <ul className="pb-4">
                      {[...g.items!, ...(g.all ? [g.all] : [])].map((i) => (
                        <li key={i.href}><Link href={i.href} onClick={() => setMobile(false)} className="block border-l-4 border-blush-deep py-2.5 pl-4 text-[1.05rem]">{i.label}</Link></li>
                      ))}
                    </ul>
                  </details>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 pt-8 sm:grid-cols-2">
            <Link href="/request-a-quote/" data-cta="mobile-menu" onClick={() => setMobile(false)} className="btn">Request a Quote</Link>
            <a href={phoneHref} className="btn-line"><Phone />Call {phone}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
