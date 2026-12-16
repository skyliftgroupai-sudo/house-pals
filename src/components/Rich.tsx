import Link from "next/link";
import { Fragment } from "react";

/** Renders [text](/path/) links inside plain content strings. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? <Link key={i} href={m[2]}>{m[1]}</Link> : <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
