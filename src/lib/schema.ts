import type { Faq, Service, Area, Post } from "@/content/types";
import { plain } from "@/components/Rich";
import { areas, areaPath } from "@/content/areas";
import { photos, type PhotoKey } from "@/content/photos";
import { services, servicePath } from "@/content/services";
import { abs, ids, site, SITE_URL } from "./site";

const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
const photoUrl = (k: PhotoKey) => abs(photos[k].src.src);
const cityNode = (a: Area) => ({ "@type": "City", name: a.city, containedInPlace: { "@type": "AdministrativeArea", name: a.slug === "san-francisco-ca" ? "California" : "San Mateo County, California" } });

/**
 * Street address, geo coordinates, price range and ratings are left out on purpose:
 * none has been confirmed by the client for publication. See docs/SCHEMA-AUDIT.md.
 */
export const businessNode = {
  "@type": "LocalBusiness",
  "@id": ids.business,
  name: site.name,
  url: abs("/"),
  description: site.description,
  logo: { "@type": "ImageObject", "@id": ids.logo, url: abs("/house-pals-logo.png"), width: 512, height: 512, caption: "House Pals logo" },
  image: { "@id": ids.logo },
  telephone: site.phoneE164,
  email: site.email,
  foundingDate: site.founded,
  founder: { "@id": ids.founder },
  address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, postalCode: site.zip, addressCountry: "US" },
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
  contactPoint: { "@type": "ContactPoint", telephone: site.phoneE164, email: site.email, contactType: "customer service", areaServed: "US-CA" },
  areaServed: areas.map(cityNode),
  sameAs: Object.values(site.social),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "House Pals cleaning services",
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", "@id": `${abs(servicePath(s.slug))}#service`, name: s.name, url: abs(servicePath(s.slug)) } })),
  },
};
export const founderNode = {
  "@type": "Person", "@id": ids.founder, name: site.founder, jobTitle: "Founder and owner", worksFor: { "@id": ids.business },
  url: abs("/about/our-founder/"), image: photoUrl("vickie"), homeLocation: { "@type": "City", name: "San Bruno, California" },
};
const websiteNode = { "@type": "WebSite", "@id": ids.website, url: abs("/"), name: site.name, publisher: { "@id": ids.business }, inLanguage: "en-US" };

/** Site-wide entities, printed once per page from the layout. */
export const siteGraph = graph(businessNode, websiteNode, founderNode);

type PageOpts = { path: string; name: string; description: string; type?: string | string[]; trail?: [string, string][]; about?: object; image?: PhotoKey; extra?: object };
function pageNodes({ path, name, description, type = "WebPage", trail, about, image, extra }: PageOpts) {
  const url = abs(path);
  const nodes: object[] = [{
    "@type": type, "@id": `${url}#webpage`, url, name, description, inLanguage: "en-US",
    isPartOf: { "@id": ids.website }, about: about ?? { "@id": ids.business },
    ...(image && { primaryImageOfPage: { "@type": "ImageObject", url: photoUrl(image), width: photos[image].src.width, height: photos[image].src.height } }),
    ...(trail && { breadcrumb: { "@id": `${url}#breadcrumb` } }), ...extra,
  }];
  if (trail) nodes.push({ "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: trail.map(([n, href], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: abs(href) })) });
  return nodes;
}
const faqNode = (path: string, items: Faq[]) => ({ "@type": "FAQPage", "@id": `${abs(path)}#faq`, isPartOf: { "@id": `${abs(path)}#webpage` }, mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })) });

export const pageSchema = (o: PageOpts & { faqs?: Faq[] }) => graph(...pageNodes(o), ...(o.faqs ? [faqNode(o.path, o.faqs)] : []));

export function serviceSchema(s: Service, trail: [string, string][]) {
  const path = servicePath(s.slug), id = `${abs(path)}#service`;
  return graph(
    ...pageNodes({ path, name: s.h1, description: s.seo.description, trail, image: s.hero, about: { "@id": id } }),
    { "@type": "Service", "@id": id, name: s.name, serviceType: s.serviceType, description: s.lead, url: abs(path), provider: { "@id": ids.business }, areaServed: areas.map(cityNode), audience: { "@type": "Audience", audienceType: s.group === "residential" ? "Homeowners and renters" : "Businesses, property managers and HOAs" } },
    faqNode(path, s.faqs.items),
  );
}
export function areaSchema(a: Area, trail: [string, string][]) {
  const path = areaPath(a.slug), id = `${abs(path)}#service`;
  return graph(
    ...pageNodes({ path, name: a.h1, description: a.seo.description, trail, image: a.hero, about: { "@id": id } }),
    { "@type": "Service", "@id": id, name: `Cleaning services in ${a.city}`, serviceType: "Cleaning service", provider: { "@id": ids.business }, areaServed: cityNode(a), url: abs(path) },
    faqNode(path, a.faqs),
  );
}
export function postSchema(p: Post, trail: [string, string][]) {
  const path = `/blog/${p.slug}/`;
  return graph(
    ...pageNodes({ path, name: p.h1, description: p.seo.description, trail, image: p.photo }),
    { "@type": "BlogPosting", "@id": `${abs(path)}#article`, headline: p.h1, description: p.seo.description, image: photoUrl(p.photo), datePublished: p.published, dateModified: p.modified, author: { "@type": "Organization", "@id": ids.business, name: site.name, url: SITE_URL }, publisher: { "@id": ids.business }, mainEntityOfPage: { "@id": `${abs(path)}#webpage` }, articleSection: p.topic },
    ...(p.faqs ? [faqNode(path, p.faqs)] : []),
  );
}
