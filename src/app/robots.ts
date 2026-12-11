import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/color-palette-generator",
        "/palettes",
        "/color-palettes",
        "/gradients",
        "/color-name-finder",
        "/color-contrast-checker",
        "/tailwind-colors",
        "/trending",
        "/image-picker",
        "/image-converter",
        "/image-recolor",
        "/collage-maker",
        "/font-generator",
        "/create",
        "/pricing",
        "/about",
      ],
      disallow: ["/login", "/register", "/profile", "/api/", "/_next/", "/payment", "/checkout"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
