"use client";

import { useState, type ReactNode } from "react";

/** Before/after comparison driven by a native range input, so it works with touch, mouse and keyboard. */
export function BeforeAfter({ before, after, fill = false }: { before: ReactNode; after: ReactNode; fill?: boolean }) {
  const [pos, setPos] = useState(50);
  return (
    <figure className={fill ? "relative h-full" : ""}>
      <div className={`relative aspect-[6/7] w-full ${fill ? "lg:aspect-auto lg:h-full" : ""} overflow-hidden rounded-card bg-mist has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-action`}>
        <div className="absolute inset-0">{after}</div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>{before}</div>
        <span className="absolute left-4 top-4 rounded-full bg-ink px-4 py-1.5 text-sm font-semibold text-white" aria-hidden="true">Before</span>
        <span className="absolute right-4 top-4 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-ink" aria-hidden="true">After</span>
        <div className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white" style={{ left: `${pos}%` }} aria-hidden="true">
          <span className="absolute left-1/2 top-1/2 grid h-14 w-14 ring-4 ring-white -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-action text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 6-6 6 6 6M15 6l6 6-6 6" /></svg>
          </span>
        </div>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Compare before and after" aria-valuetext={`${pos}% before`} className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
      </div>
      {fill
        ? <figcaption className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white px-4 py-1.5 text-[0.93rem] font-semibold">Refrigerator. Drag to compare</figcaption>
        : <figcaption className="mt-3 text-[0.95rem] text-ink-soft">Refrigerator before and after cleaning. House Pals photos.</figcaption>}
    </figure>
  );
}
