import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Cache Components is off: it hangs on Cloudflare Workers (OpenNext issues #1464, #1518).
  // Shopify reads are cached with the data cache instead (lib/cache.ts).
  images: {
    // Product images are served and resized by Shopify's CDN.
    loader: "custom",
    loaderFile: "./lib/shopify-image-loader.ts",
    remotePatterns: [{ protocol: "https", hostname: "cdn.shopify.com", pathname: "/s/files/**" }],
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
