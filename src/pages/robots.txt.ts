import type { APIRoute } from "astro";
import { SITE_URL } from "../config";
import { isPreviewBuild } from "../lib/preview";

export const GET: APIRoute = () => {
  const body = isPreviewBuild()
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap-index.xml\n`;

  return new Response(body);
};
