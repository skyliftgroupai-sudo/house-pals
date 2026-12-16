/**
 * Old house-pals.com URL -> new URL. Source of truth for next.config.mjs and docs/REDIRECT-MAP.csv.
 * Unchanged URLs (/, /about/, /services/, /faq/, /contact/) need no entry.
 */
export const redirects = [
  ["/testimonial/", "/reviews/", "Same content, clearer URL"],
  ["/book-now/", "/request-a-quote/", "Booking page replaced by the quote form"],
  ["/home-new/", "/", "Empty draft homepage"],
  ["/exploring-grundy-park-a-must-visit-nature-escape-in-san-bruno-ca/", "/service-areas/san-bruno-ca/", "Closest local page"],
  ["/exploring-the-beauty-of-commodore-park-san-bruno-ca/", "/service-areas/san-bruno-ca/", "Closest local page"],
  ["/exploring-the-beauty-and-versatility-of-san-bruno-city-park-san-bruno-california/", "/service-areas/san-bruno-ca/", "Closest local page"],
  ["/7th-walnut-park-a-tranquil-oasis-in-san-bruno-ca/", "/service-areas/san-bruno-ca/", "Closest local page"],
  ["/product/basic-studio-1-bed/", "/services/apartment-cleaning/", "Old bookable product for studio and one-bedroom cleaning"],
  // URLs proposed in the brief that were merged to avoid two pages competing for one search
  ["/services/maid-services/", "/services/house-cleaning/", "Merged: same search intent"],
  ["/services/move-in-cleaning/", "/services/move-in-move-out-cleaning/", "Merged: same search intent"],
  ["/services/move-out-cleaning/", "/services/move-in-move-out-cleaning/", "Merged: same search intent"],
];

/** Removed for good: WordPress leftovers and off-topic posts with no equivalent page. Served as HTTP 410. */
export const gone = [
  ["/hello-world/", "WordPress sample post"],
  ["/sample-page/", "WordPress sample page"],
  ["/shop/", "Empty store page"],
  ["/cart/", "Empty store page"],
  ["/checkout/", "Empty store page"],
  ["/my-account/", "Empty store page"],
  ["/payment-confirmation/", "Booking plugin page"],
  ["/payment-failed/", "Booking plugin page"],
  ["/mazra-a-mediterranean-culinary-haven-in-san-bruno-ca/", "Restaurant post, unrelated to cleaning"],
  ["/chilis-grill-bar-a-flavorful-dining-experience-in-san-bruno-ca/", "Restaurant post, unrelated to cleaning"],
  ["/category/uncategorized/", "Empty archive"],
  ["/author/aitdev/", "Empty author archive"],
];
