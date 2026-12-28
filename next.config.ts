import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Content-Security-Policy",
    value:
      "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.google.com https://www.gstatic.com https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: blob: https: https://www.google-analytics.com https://www.googletagmanager.com; media-src 'self' data: blob:; frame-src 'self' https://www.google.com https://maps.google.com https://www.youtube-nocookie.com; connect-src 'self' https://script.google.com https://script.googleusercontent.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com;",
  },
];

// Images and videos are cached for a year, so a changed file must get a new file name.
const oneYear = 31536000;
const longCache = [{ key: "Cache-Control", value: `public, max-age=${oneYear}, immutable` }];

const nextConfig: NextConfig = {
  images: { minimumCacheTTL: oneYear },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      { source: "/images/:path*", headers: longCache },
      { source: "/videos/:path*", headers: longCache },
      { source: "/jiana-suites-logo.webp", headers: longCache },
    ];
  },
};

export default nextConfig;
