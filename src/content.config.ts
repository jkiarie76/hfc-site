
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


const contact = defineCollection({
  loader: glob({
    base: "./src/content/contact",
    pattern: "contact-us.yaml",
  }),
  schema: z.object({
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),

    hero: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
      sideLabel: z.string(),
    }),

    contactHeading: z.object({
      eyebrow: z.string(),
      heading: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
    }),

    contactCards: z.array(z.object({
      icon: z.string(),
      label: z.string(),
      title: z.string(),
      linkText: z.string(),
      link: z.string(),
      note: z.string(),
      openInNewTab: z.boolean(),
      secondaryText: z.string().optional(),
    })),

    message: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      brandTitle: z.string(),
      brandDescription: z.string(),
    }),

    form: z.object({
      heading: z.string(),
      instructions: z.string(),
      nameLabel: z.string(),
      namePlaceholder: z.string(),
      emailLabel: z.string(),
      emailPlaceholder: z.string(),
      phoneLabel: z.string(),
      phonePlaceholder: z.string(),
      enquiryLabel: z.string(),
      enquiryPlaceholder: z.string(),
      enquiryOptions: z.array(z.object({
        label: z.string(),
        value: z.string(),
      })),
      subjectLabel: z.string(),
      subjectPlaceholder: z.string(),
      messageLabel: z.string(),
      messagePlaceholder: z.string(),
      buttonText: z.string(),
      disclaimer: z.string(),
    }),

    location: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      groundName: z.string(),
      address: z.string(),
      directionsText: z.string(),
      directionsLink: z.string(),
      visualLabel: z.string(),
      visualTitle: z.string(),
      visualCaption: z.string(),
    }),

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


const partners = defineCollection({
  loader: glob({
    base: "./src/content/partners",
    pattern: "partners.yaml",
  }),
  schema: z.object({
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),

    hero: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      intro: z.string(),
      description: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
      sideLabel: z.string(),
    }),

    whyHomecity: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
    }),

    benefits: z.array(z.object({
      icon: z.string(),
      title: z.string(),
      description: z.string(),
    })),

    ourPartners: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      placeholderLabel: z.string(),
      note: z.string(),
      partners: z.array(z.object({
        name: z.string(),
        logo: z.string(),
        website: z.string(),
        alt: z.string(),
      })),
    }),

    impact: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      image: z.string(),
      imageAlt: z.string(),
      imageCaption: z.string(),
      activities: z.array(z.object({
        title: z.string(),
        link: z.string(),
      })),
    }),

    partnershipTypes: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      buttonText: z.string(),
      opportunities: z.array(z.object({
        tag: z.string(),
        headingLine1: z.string(),
        headingLine2: z.string(),
        description: z.string(),
        link: z.string(),
        featured: z.boolean(),
      })),
    }),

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
  contact,
  partners,
};
