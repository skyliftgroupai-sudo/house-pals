import type { PhotoKey } from "./photos";
import type { ReviewKey } from "./reviews";

export type Faq = { q: string; a: string };

/** Body strings support inline links written as [text](/path/). */
export type Block =
  | { type: "intro"; h2: string; body: string[]; aside?: { h3: string; items: string[] } }
  | { type: "checklist"; h2: string; lead: string; groups: { h3: string; items: string[] }[]; note?: string; tone?: "blush" | "gray" }
  | { type: "compare"; h2: string; lead: string; cols: [string, string, string]; rows: [string, string, string][]; after?: string }
  | { type: "steps"; h2: string; lead?: string; items: { h3: string; text: string }[] }
  | { type: "split"; h2: string; body: string[]; photo: PhotoKey; flip?: boolean; list?: string[]; caption?: string }
  | { type: "points"; h2: string; lead?: string; items: { h3: string; text: string }[] }
  | { type: "scope"; h2: string; lead: string; items: string[]; photo: PhotoKey; caption?: string }
  | { type: "pricing"; h2: string; answer: string; factors: { h3: string; text: string }[] }
  | { type: "exclusions"; h2: string; lead: string; items: string[] }
  | { type: "beforeAfter"; h2: string; body: string }
  | { type: "quote"; review: ReviewKey; excerpt?: string };

export type Seo = {
  title: string;
  description: string;
  primary: string;
  secondary: string[];
  entities: string[];
  intent: string;
};

export type Service = {
  slug: string;
  group: "residential" | "commercial";
  name: string;
  nav: string;
  h1: string;
  lead: string;
  serviceType: string;
  hero: PhotoKey;
  heroStyle: "house" | "wide" | "tall" | "dark";
  seo: Seo;
  blocks: Block[];
  faqs: { h2: string; items: Faq[] };
  areas: { h2: string; text: string };
  related: string[];
  cta: { h2: string; text: string };
};

export type Area = {
  slug: string;
  city: string;
  zips: string;
  h1: string;
  lead: string;
  hero: PhotoKey;
  seo: Seo;
  company: { h2: string; body: string[] };
  servicesH2: string;
  services: { h3: string; text: string; href: string; link: string }[];
  neighborhoods: { h2: string; lead: string; list: string[]; note: string };
  local: { h2: string; items: { h3: string; text: string }[] };
  why: { h2: string; body: string[] };
  cost: { h2: string; body: string[] };
  reviews: { h2: string; lead: string; keys: ReviewKey[] };
  faqs: Faq[];
  nearby: string[];
  cta: { h2: string; text: string };
};

export type Post = {
  slug: string;
  h1: string;
  excerpt: string;
  photo: PhotoKey;
  published: string;
  modified: string;
  topic: string;
  seo: Seo;
  answer: string;
  body: PostNode[];
  faqs?: Faq[];
  next: { text: string; href: string; label: string };
  related: string[];
};

export type PostNode =
  | { t: "h2" | "h3"; text: string }
  | { t: "p"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "table"; cols: string[]; rows: string[][]; caption: string };
