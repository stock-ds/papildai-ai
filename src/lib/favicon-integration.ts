import type { AstroIntegration } from "astro";
import { fetchCitationFavicons } from "./citation-favicons";

let pending: Promise<void> | null = null;

export function citationFavicons(): AstroIntegration {
  return {
    name: "citation-favicons",
    hooks: {
      "astro:config:setup": async ({ logger }) => {
        if (!pending) {
          pending = fetchCitationFavicons(process.cwd()).catch((error: unknown) => {
            pending = null;
            const message = error instanceof Error ? error.message : String(error);
            logger.warn(`Citation favicons were not fetched (${message}). Generic icons will be used.`);
          });
        }
        await pending;
      },
    },
  };
}
