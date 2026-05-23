import type { MetadataRoute } from "next";

const BASE_URL = "https://blog-eight-phi-13.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin/" },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
