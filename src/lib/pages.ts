import { areas, areaPath } from "@/content/areas";
import { posts } from "@/content/posts";
import { services, servicePath } from "@/content/services";

/** Title, description and H1 for hand-built pages. Service, city and article pages keep theirs next to their content. */
export const corePages = {
  home: { path: "/", title: "House Cleaning San Bruno, CA | House Pals Since 1994", description: "Home, apartment, HOA and office cleaning in San Bruno and the Bay Area from a woman-owned company. Eco-friendly products first. Request a free quote.", h1: "Professional House Cleaning Services in San Bruno & the Bay Area", primary: "house cleaning San Bruno", intent: "Transactional, local" },
  about: { path: "/about/", title: "About House Pals | San Bruno Cleaning Company Since 1994", description: "House Pals is a woman-owned San Bruno cleaning company founded in 1994. Learn what we stand for, who we work with and how we treat the places we clean.", h1: "A San Bruno Cleaning Company, Run by Its Founder", primary: "House Pals San Bruno", intent: "Navigational, trust" },
  founder: { path: "/about/our-founder/", title: "Vickie Vasiloudis, Founder of House Pals | San Bruno", description: "Vickie Vasiloudis started cleaning in her family’s Millbrae home and founded House Pals in 1994. Read how she runs the company today.", h1: "Vickie Vasiloudis, Founder and Owner", primary: "Vickie Vasiloudis House Pals", intent: "Navigational, trust" },
  services: { path: "/services/", title: "Cleaning Services in San Bruno & the Bay Area | House Pals", description: "Compare every House Pals service: regular and deep cleaning, move-outs, offices, HOAs, turnovers and more, in San Bruno and nearby Bay Area cities.", h1: "Cleaning Services for Homes, Buildings and Businesses", primary: "cleaning services San Bruno", intent: "Commercial investigation" },
  areas: { path: "/service-areas/", title: "House Cleaning Service Areas, SF Peninsula | House Pals", description: "House Pals cleans homes and buildings in San Francisco, Daly City, South San Francisco, San Bruno and Millbrae. See what we offer in each city.", h1: "Where We Clean: San Francisco to Millbrae", primary: "house cleaning Peninsula", intent: "Local investigation" },
  reviews: { path: "/reviews/", title: "House Pals Reviews From Bay Area Customers", description: "Read what House Pals customers say about home, building and move-in cleaning, including people who have stayed with us for more than ten years.", h1: "Reviews From House Pals Customers", primary: "House Pals reviews", intent: "Trust" },
  gallery: { path: "/gallery/", title: "House Cleaning Before & After Photos | House Pals", description: "Photos taken by House Pals on real jobs around the Bay Area, including a before-and-after refrigerator cleaning, a vacant unit and a building entry.", h1: "Photos From Real House Pals Jobs", primary: "house cleaning before and after", intent: "Trust" },
  faq: { path: "/faq/", title: "House Cleaning Questions and Answers | House Pals", description: "Answers about cleaning prices, what’s included, products, keys, scheduling and service areas from House Pals in San Bruno, CA.", h1: "Frequently Asked Questions", primary: "house cleaning FAQ San Bruno", intent: "Informational" },
  contact: { path: "/contact/", title: "Contact House Pals | (415) 922-4333 | San Bruno, CA", description: "Call (415) 922-4333 or email service@house-pals.com. House Pals answers Monday to Friday, 9 am to 5 pm, from San Bruno, California.", h1: "Contact House Pals", primary: "House Pals phone number", intent: "Navigational" },
  quote: { path: "/request-a-quote/", title: "Request a Free Cleaning Quote | House Pals, San Bruno", description: "Ask for a free, no-obligation cleaning quote for your home, apartment, office or building in San Bruno, San Francisco and nearby cities.", h1: "Request a Free Cleaning Quote", primary: "house cleaning quote San Bruno", intent: "Transactional" },
  cfr: { path: "/cleaning-for-a-reason/", title: "Cleaning for a Reason Partner | House Pals, San Bruno", description: "House Pals is a partner of Cleaning for a Reason, a nonprofit that arranges free home cleaning for people with cancer. How it works and how to apply.", h1: "Free Cleanings for People With Cancer", primary: "Cleaning for a Reason Bay Area", intent: "Informational, community" },
  blog: { path: "/blog/", title: "Cleaning Advice for Homes and Buildings | House Pals", description: "Practical cleaning guides from House Pals: standard vs. deep cleaning, move-out checklists, getting ready for cleaners and HOA schedules.", h1: "Cleaning Advice", primary: "house cleaning tips", intent: "Informational" },
  privacy: { path: "/privacy-policy/", title: "Privacy Policy | House Pals", description: "What information House Pals collects through this website, why we collect it, who can see it and how to ask us to delete it.", h1: "Privacy Policy", primary: "", intent: "Legal" },
  terms: { path: "/terms-and-conditions/", title: "Terms and Conditions | House Pals", description: "Terms for using the House Pals website, including how online quote requests work and what they do and don’t commit you to.", h1: "Terms and Conditions", primary: "", intent: "Legal" },
} as const;

export const CONTENT_DATE = "2026-12-16";

export const indexablePaths: { path: string; modified: string }[] = [
  ...Object.values(corePages).map((p) => ({ path: p.path, modified: CONTENT_DATE })),
  ...services.map((s) => ({ path: servicePath(s.slug), modified: CONTENT_DATE })),
  ...areas.map((a) => ({ path: areaPath(a.slug), modified: CONTENT_DATE })),
  ...posts.map((p) => ({ path: `/blog/${p.slug}/`, modified: p.modified })),
];
