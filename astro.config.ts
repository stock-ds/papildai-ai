import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE_URL } from "./src/config";
import { citationFavicons } from "./src/lib/favicon-integration";
import { isPreviewBuild } from "./src/lib/preview";

export default defineConfig({
  site: SITE_URL,
  output: "static",
  trailingSlash: "always",
  integrations: [citationFavicons(), ...(isPreviewBuild() ? [] : [sitemap()])],
  build: {
    format: "directory",
    inlineStylesheets: "never",
  },
});
