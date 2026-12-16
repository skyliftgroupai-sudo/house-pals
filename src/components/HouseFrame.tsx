import type { PhotoKey } from "@/content/photos";
import { Photo } from "./Photo";

/**
 * The signature brand device: a photo set inside the logo's house,
 * with the same heavy charcoal roof and pink chimney cap.
 */
export function HouseFrame({ name, sizes, priority, position = "object-center", className = "" }: { name: PhotoKey; sizes: string; priority?: boolean; position?: string; className?: string }) {
  return (
    <div className={`relative aspect-[600/590] w-full ${className}`}>
      <svg viewBox="0 0 600 590" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <rect x="462" y="58" width="48" height="130" fill="#191d20" />
        <rect x="452" y="38" width="68" height="24" fill="#f43f83" />
      </svg>
      <div className="absolute inset-0" style={{ clipPath: "polygon(5% 32%, 50% 4.5%, 95% 32%, 95% 100%, 5% 100%)" }}>
        <Photo name={name} sizes={sizes} priority={priority} className={`h-full w-full ${position}`} />
      </div>
      <svg viewBox="0 0 600 590" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <path d="M2 203 L300 21 L598 203" fill="none" stroke="#191d20" strokeWidth="32" strokeLinejoin="miter" />
      </svg>
    </div>
  );
}
