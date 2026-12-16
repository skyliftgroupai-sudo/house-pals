import { gone, redirects } from "./src/lib/redirects.mjs";

const indexable = process.env.SITE_INDEXABLE === "true";

// Inline scripts are needed for JSON-LD and Next's static hydration data; third-party hosts are only those we can be configured to use.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://connect.facebook.net https://www.clarity.ms https://*.clarity.ms https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://www.facebook.com https://*.clarity.ms https://c.bing.com https://www.google.com https://googleads.g.doubleclick.net",
  "font-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.clarity.ms https://www.facebook.com https://www.google.com https://googleads.g.doubleclick.net",
  "frame-src https://challenges.cloudflare.com https://www.googletagmanager.com",
  "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'self'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [70, 80], deviceSizes: [390, 640, 828, 1080, 1440, 1920], imageSizes: [96, 160, 256, 320] },
  turbopack: { root: import.meta.dirname },
  async headers() {
    const headers = [
      { key: "Content-Security-Policy", value: csp },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Strict-Transport-Security", value: "max-age=31536000" },
    ];
    if (!indexable) headers.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    return [{ source: "/(.*)", headers }];
  },
  async redirects() {
    // statusCode 301 (not Next's default 308) as requested in the migration brief
    return redirects.map(([source, destination]) => ({ source: source.replace(/\/$/, "") + "{/}?", destination, statusCode: 301 }));
  },
  async rewrites() {
    return { beforeFiles: gone.map(([source]) => ({ source: source.replace(/\/$/, "") + "{/}?", destination: "/api/gone/" })) };
  },
};
export default nextConfig;
