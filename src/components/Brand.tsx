import Image from "next/image";
import logo from "@/assets/brand/house-pals-logo.webp";

export function Brand({ dark = false, size = "header" }: { dark?: boolean; size?: "header" | "footer" }) {
  const img = <Image src={logo} alt="" sizes="96px" quality={80} className={size === "header" ? "h-12 w-auto sm:h-[3.75rem]" : "h-20 w-auto"} loading={size === "header" ? "eager" : "lazy"} />;
  return (
    <span className="flex items-center gap-2.5">
      {dark ? <span className="rounded-card bg-white p-2">{img}</span> : img}
      <span className={`font-display text-[1.45rem] font-extrabold leading-none tracking-[-0.035em] sm:text-[1.65rem] ${dark ? "text-white" : "text-ink"}`}>
        House Pals
      </span>
    </span>
  );
}
