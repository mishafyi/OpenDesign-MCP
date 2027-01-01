import type { MetadataRoute } from "next"

import { NEEDS } from "@/lib/catalog"
import { SITE_URL } from "@/lib/links"

// A static export needs metadata routes marked static.
export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/privacy/", ...NEEDS.map(({ slug }) => `/${slug}/`)].map((path) => ({ url: `${SITE_URL}${path}` }))
}
