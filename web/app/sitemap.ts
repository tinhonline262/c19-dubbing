import type { MetadataRoute } from "next";
import { NAV_LINKS, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/demo", ...NAV_LINKS.map((link) => link.href)].map((path) => ({ url: `${SITE_URL}${path}/` }));
}
