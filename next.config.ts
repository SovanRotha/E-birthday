import type { NextConfig } from "next";

/** For every page. Scripts are not restricted: that would need a new code in each page and rule out prepared ones. */
const securityHeaders = {
  // Other websites can't put these pages in a frame and trick people into clicking.
  "Content-Security-Policy": "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  // The microphone is for blowing out the candles.
  "Permissions-Policy": "camera=(), geolocation=(), microphone=(self)",
  // Browsers only follow this on HTTPS.
  "Strict-Transport-Security": "max-age=31536000",
};

const nextConfig: NextConfig = {
  // The browser tests build their own copy. See playwright.config.ts.
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  poweredByHeader: false,
  headers: async () => [
    { source: "/:path*", headers: Object.entries(securityHeaders).map(([key, value]) => ({ key, value })) },
  ],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Video pictures pass through this site, so visitors don't contact these companies before pressing play.
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      { protocol: "https", hostname: "i.vimeocdn.com" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
