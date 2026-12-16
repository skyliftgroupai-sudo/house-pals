/**
 * Single source of truth for business facts.
 * Everything here was checked against house-pals.com on 2026-12-16 (see docs/HOUSE-PALS-AUDIT.md).
 * Change a fact here and it updates the pages, schema, llms.txt and footer together.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://house-pals.com").replace(/\/$/, "");

/** Only true on the approved production launch. Everything else is served noindex. */
export const INDEXABLE = process.env.SITE_INDEXABLE === "true";

export const site = {
  name: "House Pals",
  founded: "1994",
  founder: "Vickie Vasiloudis",
  phone: "(415) 922-4333",
  phoneHref: "tel:+14159224333",
  phoneE164: "+1-415-922-4333",
  email: "service@house-pals.com",
  city: "San Bruno",
  region: "CA",
  zip: "94066",
  license: "0314334",
  hours: "Monday to Friday, 9 am to 5 pm",
  hoursWeekend: "Closed Saturday and Sunday",
  description:
    "House Pals is a woman-owned cleaning company based in San Bruno, California. Since 1994 it has cleaned homes, apartment buildings, HOA common areas and offices in San Bruno, San Francisco, South San Francisco, Daly City and Millbrae.",
  /** Opens the House Pals Google Business Profile directly (permanent ID, same profile as share.google/PbtyzzLdyHbhPqxys). */
  googleProfile: "https://www.google.com/maps?cid=4543171291974864214",
  social: {
    facebook: "https://www.facebook.com/housepals.sf/",
    yelp: "https://www.yelp.com/biz/house-pals-san-bruno-5",
    google: "https://www.google.com/maps?cid=4543171291974864214",
  },
} as const;

export const ids = {
  business: `${SITE_URL}/#business`,
  website: `${SITE_URL}/#website`,
  founder: `${SITE_URL}/#founder`,
  logo: `${SITE_URL}/#logo`,
};

export const abs = (path: string) => `${SITE_URL}${path}`;
