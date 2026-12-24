import type { NextConfig } from "next";

// Sample phone numbers, prices and jobs must never go live as if they were real.
if (process.env.NEXT_PUBLIC_SITE_DRAFT === "false" && process.env.NEXT_PUBLIC_SITE_DEMO !== "false") {
  throw new Error("This site still uses sample details. Set NEXT_PUBLIC_SITE_DEMO=false and fill in the client's facts before launch.");
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
