
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const support = defineCollection({
  loader: glob({
    base: "./src/content/support",
    pattern: "support-us.yaml",
  }),

  schema: z.object({
    hero: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      intro: z.string(),
      description: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
      statusText: z.string(),
    }),

    whySupport: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
    }),

    benefits: z.array(
      z.object({
        icon: z.string(),
        title: z.string(),
        description: z.string(),
      })
    ),

    optionsHeading: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
    }),

    supportOptions: z.array(
      z.object({
        label: z.string(),
        title: z.string(),
        description: z.string(),
        buttonText: z.string(),
        buttonLink: z.string(),
      })
    ),

    payments: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      statusText: z.string(),
      note: z.string(),
      cardTitle: z.string(),
      cardDescription: z.string(),
      cardFooter: z.string(),
    }),

    paymentMethods: z.array(
      z.object({
        name: z.string(),
        icon: z.string(),
        available: z.boolean(),
      })
    ),

    otherSupport: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
    }),

    otherLinks: z.array(
      z.object({
        label: z.string(),
        url: z.string(),
      })
    ),

    finalCta: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      primaryButtonText: z.string(),
      primaryButtonLink: z.string(),
      secondaryButtonText: z.string(),
      secondaryButtonLink: z.string(),
    }),
  }),
});

export const collections = {
  support,
};
