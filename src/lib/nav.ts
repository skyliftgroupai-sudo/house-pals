import { areas, areaPath } from "@/content/areas";
import { commercial, residential, servicePath } from "@/content/services";

export type NavItem = { label: string; href: string; note?: string };
export type NavGroup = { label: string; href?: string; items?: NavItem[]; all?: NavItem };

export const nav: NavGroup[] = [
  { label: "Home", href: "/" },
  { label: "Residential Cleaning", items: residential.map((s) => ({ label: s.nav, href: servicePath(s.slug) })), all: { label: "Compare home services", href: "/services/#residential" } },
  { label: "Commercial Cleaning", items: commercial.map((s) => ({ label: s.nav, href: servicePath(s.slug) })), all: { label: "Compare commercial services", href: "/services/#commercial" } },
  { label: "Service Areas", items: areas.map((a) => ({ label: a.city, href: areaPath(a.slug) })), all: { label: "All service areas", href: "/service-areas/" } },
  {
    label: "About Us",
    items: [
      { label: "About House Pals", href: "/about/" },
      { label: "Our founder", href: "/about/our-founder/" },
      { label: "Customer reviews", href: "/reviews/" },
      { label: "Photos of our work", href: "/gallery/" },
      { label: "Cleaning for a Reason", href: "/cleaning-for-a-reason/" },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "Cleaning advice", href: "/blog/" },
      { label: "Questions and answers", href: "/faq/" },
      { label: "Contact us", href: "/contact/" },
    ],
  },
];
