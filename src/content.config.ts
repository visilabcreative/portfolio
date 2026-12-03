import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { contactKeys, creativeCategories, devCategories } from "./data/site";

// Satu folder per project: <slug>/index.md (+ gambar cover). Folder berawalan _ diabaikan.
const projects = (dir: string, categories: readonly [string, ...string[]]) =>
  defineCollection({
    loader: glob({ base: `./src/content/${dir}`, pattern: "[!_]*/index.md" }),
    schema: ({ image }) =>
      z.object({
        title: z.string(),
        category: z.enum(categories),
        label: z.string().optional(),
        tags: z.array(z.string()).default([]),
        image: image().optional(),
        link: z.url().optional(),
        order: z.number().default(100),
        // hero = tampil besar di hero; osborn = masuk studi kasus. Keduanya tidak diulang di grid karya.
        showcase: z.enum(["hero", "osborn"]).optional(),
      }),
  });

const bundles = defineCollection({
  loader: glob({ base: "./src/content/bundles", pattern: "[!_]*.yaml" }),
  schema: z.object({
    name: z.string(),
    price: z.string(),
    tagline: z.string().optional(),
    description: z.string().optional(),
    featured: z.boolean().default(false),
    contact: z.enum(contactKeys).optional(),
    order: z.number().default(100),
    items: z.array(z.string()).min(1),
  }),
});

const services = defineCollection({
  loader: glob({ base: "./src/content/services", pattern: "[!_]*.yaml" }),
  schema: z.object({
    name: z.string(),
    contact: z.enum(contactKeys),
    order: z.number().default(100),
    rows: z
      .array(z.object({ name: z.string(), price: z.string(), includes: z.string() }))
      .min(1),
  }),
});

export const collections = {
  dev: projects("dev", devCategories),
  creative: projects("creative", creativeCategories),
  bundles,
  services,
};
