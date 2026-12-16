import type { Faq, Service, Area, Post } from "@/content/types";
import { plain } from "@/components/Rich";
import { founderBio } from "@/content/company";
import { areas, areaPath } from "@/content/areas";
import { photos, type PhotoKey } from "@/content/photos";
import { commercial, getService, residential, servicePath } from "@/content/services";
import { CONTENT_DATE } from "./pages";
import { abs, ids, site } from "./site";

const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
const photoUrl = (k: PhotoKey) => abs(photos[k].src.src);
/** `sameAs` ties each city to its public encyclopedia entry, so "San Bruno" can't be read as another place. */
const cityNode = (a: Area) => ({
  "@type": "City", name: a.city, sameAs: `https://en.wikipedia.org/wiki/${a.city.replace(/ /g, "_")}${a.slug === "san-francisco-ca" ? "" : ",_California"}`,
  containedInPlace: { "@type": "AdministrativeArea", name: a.slug === "san-francisco-ca" ? "California" : "San Mateo County, California" },
});
const serviceRef = (s: Service) => ({ "@type": "Service", "@id": `${abs(servicePath(s.slug))}#service`, name: s.name, url: abs(servicePath(s.slug)) });
const catalog = (name: string, list: Service[]) => ({ "@type": "OfferCatalog", name, itemListElement: list.map((s) => ({ "@type": "Offer", itemOffered: serviceRef(s) })) });
/** An offer with no price: House Pals quotes each job, and says so on every service page. */
const quoteOffer = { "@type": "Offer", url: abs("/request-a-quote/"), description: "Priced per job after a free, no-obligation consultation.", offeredBy: { "@id": ids.business } };
const photoNode = (k: PhotoKey) => ({ "@type": "ImageObject", url: photoUrl(k), contentUrl: photoUrl(k), width: photos[k].src.width, height: photos[k].src.height, caption: photos[k].alt });
/** Marked as House Pals' work only when House Pals took the photo. */
const ownPhotoNode = (k: PhotoKey) => ({ ...photoNode(k), creator: { "@id": ids.business }, creditText: site.name });

/**
 * Street address, geo coordinates, price range and ratings are left out on purpose:
 * none has been confirmed by the client for publication, and the Google profile hides its address too. See docs/SCHEMA-AUDIT.md.
 */
export const businessNode = {
  "@type": ["LocalBusiness", "Organization"],
  "@id": ids.business,
  name: site.name,
  url: abs("/"),
  description: site.description,
  logo: { "@type": "ImageObject", "@id": ids.logo, url: abs("/house-pals-logo.png"), width: 512, height: 512, caption: "House Pals logo" },
  image: [{ "@id": ids.logo }, ownPhotoNode("walkway"), ownPhotoNode("bathtub")],
  telephone: site.phoneE164,
  email: site.email,
  foundingDate: site.founded,
  founder: { "@id": ids.founder },
  address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, postalCode: site.zip, addressCountry: "US" },
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" },
  contactPoint: { "@type": "ContactPoint", telephone: site.phoneE164, email: site.email, contactType: "customer service", areaServed: areas.map((a) => a.city) },
  areaServed: areas.map(cityNode),
  sameAs: Object.values(site.social),
  hasMap: site.googleProfile,
  identifier: { "@type": "PropertyValue", name: "Business license", value: site.license },
  memberOf: { "@type": "NGO", "@id": "https://cleaningforareason.org/#organization", name: "Cleaning for a Reason", url: "https://cleaningforareason.org/" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "House Pals cleaning services",
    itemListElement: [catalog("Residential cleaning", residential), catalog("Commercial and property cleaning", commercial)],
  },
};
export const founderNode = {
  "@type": "Person", "@id": ids.founder, name: site.founder, jobTitle: "Founder and owner", worksFor: { "@id": ids.business },
  description: founderBio, url: abs("/about/our-founder/"), image: photoNode("vickie"), homeLocation: { "@type": "City", name: "San Bruno, California" },
};
const websiteNode = { "@type": "WebSite", "@id": ids.website, url: abs("/"), name: site.name, description: site.description, publisher: { "@id": ids.business }, about: { "@id": ids.business }, inLanguage: "en-US" };

/** Site-wide entities, printed once per page from the layout. */
export const siteGraph = graph(businessNode, websiteNode, founderNode);

type PageOpts = { modified?: string; path: string; name: string; description: string; type?: string | string[]; trail?: [string, string][]; about?: object; image?: PhotoKey; extra?: object };
function pageNodes({ path, name, description, type = "WebPage", trail, about, image, extra, modified = CONTENT_DATE }: PageOpts) {
  const url = abs(path);
  const nodes: object[] = [{
    "@type": type, "@id": `${url}#webpage`, url, name, description, inLanguage: "en-US", dateModified: modified,
    isPartOf: { "@id": ids.website }, about: about ?? { "@id": ids.business },
    ...(image && { primaryImageOfPage: photoNode(image) }),
    ...(trail && { breadcrumb: { "@id": `${url}#breadcrumb` } }), ...extra,
  }];
  if (trail) nodes.push({ "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: trail.map(([n, href], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: abs(href) })) });
  return nodes;
}
const faqNode = (path: string, items: Faq[]) => ({ "@type": "FAQPage", "@id": `${abs(path)}#faq`, isPartOf: { "@id": `${abs(path)}#webpage` }, mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })) });

export const pageSchema = (o: PageOpts & { faqs?: Faq[] }) => graph(...pageNodes(o), ...(o.faqs ? [faqNode(o.path, o.faqs)] : []));

const itemList = (items: { name: string; url: string }[]) => ({ "@type": "ItemList", numberOfItems: items.length, itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name, url: i.url })) });
/** Index pages name what they list; each list mirrors the cards on the page. */
export const listOf = {
  services: () => ({ mainEntity: itemList([...residential, ...commercial].map((s) => ({ name: s.name, url: abs(servicePath(s.slug)) }))) }),
  areas: () => ({ mainEntity: itemList(areas.map((a) => ({ name: `${a.city}, CA`, url: abs(areaPath(a.slug)) }))) }),
  posts: (posts: readonly Post[]) => ({ mainEntity: itemList(posts.map((p) => ({ name: p.h1, url: abs(`/blog/${p.slug}/`) }))) }),
  photos: (keys: PhotoKey[]) => ({ image: keys.map(ownPhotoNode) }),
  business: { mainEntity: { "@id": ids.business } },
};

export function serviceSchema(s: Service, trail: [string, string][]) {
  const path = servicePath(s.slug), id = `${abs(path)}#service`;
  return graph(
    ...pageNodes({ path, name: s.h1, description: s.seo.description, trail, image: s.hero, about: { "@id": id } }),
    { "@type": "Service", "@id": id, name: s.name, serviceType: s.serviceType, description: s.seo.description, url: abs(path), mainEntityOfPage: { "@id": `${abs(path)}#webpage` }, image: photoUrl(s.hero), offers: quoteOffer, isRelatedTo: s.related.map((r) => ({ "@id": `${abs(servicePath(r))}#service` })), provider: { "@id": ids.business }, areaServed: areas.map(cityNode), audience: { "@type": "Audience", audienceType: s.group === "residential" ? "Homeowners and renters" : "Businesses, property managers and HOAs" } },
    faqNode(path, s.faqs.items),
  );
}
/** The services an area page links to, in page order and without repeats. */
const areaServices = (a: Area) => [...new Set(a.services.map((s) => s.href.match(/^\/services\/([^/]+)\/$/)?.[1]))].flatMap((slug) => (slug && getService(slug)) || []);

export function areaSchema(a: Area, trail: [string, string][]) {
  const path = areaPath(a.slug), id = `${abs(path)}#service`;
  return graph(
    ...pageNodes({ path, name: a.h1, description: a.seo.description, trail, image: a.hero, about: { "@id": id } }),
    { "@type": "Service", "@id": id, name: `Cleaning services in ${a.city}, CA`, serviceType: "House and commercial cleaning", description: a.seo.description, mainEntityOfPage: { "@id": `${abs(path)}#webpage` }, offers: quoteOffer, hasOfferCatalog: catalog(a.servicesH2, areaServices(a)), provider: { "@id": ids.business }, areaServed: cityNode(a), url: abs(path) },
    faqNode(path, a.faqs),
  );
}
export function postSchema(p: Post, trail: [string, string][]) {
  const path = `/blog/${p.slug}/`;
  return graph(
    ...pageNodes({ path, name: p.h1, description: p.seo.description, trail, image: p.photo, modified: p.modified }),
    { "@type": "BlogPosting", "@id": `${abs(path)}#article`, headline: p.h1, description: p.seo.description, url: abs(path), inLanguage: "en-US", image: photoNode(p.photo), datePublished: p.published, dateModified: p.modified, author: { "@type": "Organization", "@id": ids.business, name: site.name, url: abs("/") }, publisher: { "@id": ids.business }, mainEntityOfPage: { "@id": `${abs(path)}#webpage` }, articleSection: p.topic },
    ...(p.faqs ? [faqNode(path, p.faqs)] : []),
  );
}
