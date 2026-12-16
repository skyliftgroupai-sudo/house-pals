import Image from "next/image";
import { photos, type PhotoKey } from "@/content/photos";

export function Photo({ name, sizes, className = "", priority = false, alt }: { name: PhotoKey; sizes: string; className?: string; priority?: boolean; alt?: string }) {
  const p = photos[name];
  return <Image src={p.src} alt={alt ?? p.alt} sizes={sizes} quality={70} className={`object-cover ${className}`} preload={priority} fetchPriority={priority ? "high" : undefined} loading={priority ? "eager" : "lazy"} />;
}
