import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { isoDate, supplementSchema } from "./lib/supplement-schema";

const pages = defineCollection({
  loader: glob({
    base: "./src/content/pages",
    pattern: "**/*.md",
  }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    lastReviewed: isoDate,
  }),
});

const supplements = defineCollection({
  loader: glob({
    base: "./src/content/supplements",
    pattern: "**/*.md",
  }),
  schema: supplementSchema,
});

export const collections = { pages, supplements };
