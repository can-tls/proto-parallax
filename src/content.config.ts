import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const experience = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/experience",
  }),
  schema: z.object({
    company: z.string(),
    role: z.string().optional(),
    location: z.string().optional(),
    period: z.string().optional(),
    order: z.number().int(),
  }),
});

const education = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/education",
  }),
  schema: z.object({
    type: z.string(),
    institution: z.string().optional(),
    additionalQualification: z.boolean().default(false),
    location: z.string().optional(),
    period: z.string().optional(),
    order: z.number().int(),
  }),
});

export const collections = {
  experience,
  education,
};
