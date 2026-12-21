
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
    benefits: z.array(z.object({
      icon: z.string(),
      title: z.string(),
      description: z.string(),
    })),
    optionsHeading: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
    }),
    supportOptions: z.array(z.object({
      label: z.string(),
      title: z.string(),
      description: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
    })),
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
    paymentMethods: z.array(z.object({
      name: z.string(),
      icon: z.string(),
      available: z.boolean(),
    })),
    otherSupport: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
    }),
    otherLinks: z.array(z.object({
      label: z.string(),
      url: z.string(),
    })),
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

const newsPage = defineCollection({
  loader: glob({
    base: "./src/content/news-page",
    pattern: "news-page.yaml",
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
      backgroundImage: z.string(),
      backgroundImageAlt: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
      bottomLeft: z.string(),
      bottomRight: z.string(),
    }),
    newsroom: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      archiveLabel: z.string(),
      filterLabel: z.string(),
      emptyHeading: z.string(),
      emptyDescription: z.string(),
      readMoreText: z.string(),
    }),
    finalCta: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
    }),
  }),
});

const news = defineCollection({
  loader: glob({
    base: "./src/content/news",
    pattern: "**/*.md",
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    category: z.enum([
      "First Team",
      "Academy",
      "Match Reports",
      "Club News",
    ]),
    excerpt: z.string(),
    coverImage: z.string(),
    coverImageAlt: z.string(),
    publishDate: z.coerce.date(),
    author: z.string(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(true),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
  }),
});

const aboutOverview = defineCollection({
  loader: glob({
    base: "./src/content/about-overview",
    pattern: "about-overview.yaml",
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
      backgroundImage: z.string(),
      backgroundImageAlt: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
      bottomLeft: z.string(),
      bottomRight: z.string(),
    }),
    intro: z.object({
      image: z.string(),
      imageAlt: z.string(),
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      paragraphs: z.array(z.string()),
      signature: z.string(),
    }),
    direction: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      vision: z.object({
        label: z.string(),
        title: z.string(),
        description: z.string(),
      }),
      mission: z.object({
        label: z.string(),
        title: z.string(),
        description: z.string(),
      }),
    }),
    values: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      items: z.array(z.object({
        title: z.string(),
        description: z.string(),
        symbol: z.string(),
      })),
    }),
    leadership: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      introParagraphs: z.array(z.string()),
      buttonText: z.string(),
      buttonLink: z.string(),
      visualMark: z.string(),
      visualName: z.string(),
      visualLine1: z.string(),
      visualLine2: z.string(),
      groups: z.array(z.object({
        title: z.string(),
        members: z.array(z.object({
          role: z.string(),
          name: z.string(),
          photo: z.string(),
          photoAlt: z.string(),
        })),
      })),
    }),
    pathway: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      cards: z.array(z.object({
        number: z.string(),
        category: z.string(),
        tag: z.string(),
        title: z.string(),
        description: z.string(),
        buttonText: z.string(),
        link: z.string(),
      })),
    }),
    community: z.object({
      image: z.string(),
      imageAlt: z.string(),
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      paragraphs: z.array(z.string()),
      points: z.array(z.object({
        label: z.string(),
      })),
      buttonText: z.string(),
      buttonLink: z.string(),
    }),
    finalCta: z.object({
      backgroundImage: z.string(),
      backgroundImageAlt: z.string(),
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

const gallery = defineCollection({
  loader: glob({
    base: "./src/content/gallery",
    pattern: "gallery.yaml",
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
      sideNumber: z.string(),
      sideLabel: z.string(),
    }),
    gallerySection: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      note: z.string(),
    }),
    items: z.array(z.object({
      category: z.enum([
        "Senior Team",
        "Academies",
        "Women Team",
        "Matchday",
        "Training",
        "Community",
      ]),
      image: z.string(),
      imageAlt: z.string(),
      title: z.string(),
      description: z.string(),
    })),
    finalCta: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
    }),
  }),
});

const seniorTeam = defineCollection({
  loader: glob({
    base: "./src/content/senior-team",
    pattern: "senior-team.yaml",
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
      sideNumber: z.string(),
    }),
    intro: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
    }),
    squadSection: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      sideText: z.string(),
      note: z.string(),
    }),
    squad: z.array(z.object({
      number: z.string(),
      name: z.string(),
      position: z.enum([
        "GOALKEEPER",
        "DEFENDER",
        "MIDFIELDER",
        "FORWARD",
      ]),
      photo: z.string(),
      photoAlt: z.string(),
    })),
    staffSection: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
    }),
    staff: z.array(z.object({
      role: z.string(),
      name: z.string(),
    })),
    values: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
      visualMark: z.string(),
    }),
    finalCta: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
    }),
  }),
});

const academies = defineCollection({
  loader: glob({
    base: "./src/content/academies",
    pattern: "academies.yaml",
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
      visualMark: z.string(),
    }),
    intro: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description1: z.string(),
      description2: z.string(),
    }),
    pathwaySection: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      note: z.string(),
    }),
    academyLevels: z.array(z.object({
      number: z.string(),
      name: z.string(),
      age: z.string(),
      description: z.string(),
      focus: z.array(z.string()),
    })),
    academyGroupsSection: z.object({
      eyebrow: z.string(),
      heading: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      footerText: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
    }),
    academyGroups: z.array(z.object({
      number: z.string(),
      ageGroup: z.string(),
      name: z.string(),
      description: z.string(),
      ageRange: z.string(),
    })),
    valuesSection: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
    }),
    values: z.array(z.object({
      number: z.string(),
      title: z.string(),
      description: z.string(),
    })),
    seniorPathway: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
      nodes: z.array(z.string()),
    }),
    finalCta: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
    }),
  }),
});

const womenTeam = defineCollection({
  loader: glob({
    base: "./src/content/women-team",
    pattern: "women-team.yaml",
  }),
  schema: z.object({
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),
    hero: z.object({
      eyebrow: z.string(),
      status: z.string(),
      headingLine1: z.string(),
      headingLine2: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
      visualMark: z.string(),
    }),
    message: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      teamName: z.string(),
      closingMessage: z.string(),
    }),
    finalCta: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      firstButtonText: z.string(),
      firstButtonLink: z.string(),
      secondButtonText: z.string(),
      secondButtonLink: z.string(),
    }),
  }),
});

const matchCenter = defineCollection({
  loader: glob({
    base: "./src/content/match-center",
    pattern: "match-center.yaml",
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
      backgroundImage: z.string(),
      backgroundImageAlt: z.string(),
      bottomLeft: z.string(),
      bottomRight: z.string(),
    }),
    competition: z.object({
      name: z.string(),
      federation: z.string(),
      season: z.string(),
      zone: z.string(),
      teamCount: z.number(),
    }),
    fixtureSection: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      upcomingLabel: z.string(),
      resultsLabel: z.string(),
      emptyUpcomingHeading: z.string(),
      emptyUpcomingDescription: z.string(),
      emptyResultsHeading: z.string(),
      emptyResultsDescription: z.string(),
    }),
    standingsSection: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      tableNote: z.string(),
      expandButtonText: z.string(),
      collapseButtonText: z.string(),
    }),
    standings: z.array(z.object({
      team: z.string(),
      played: z.number().nullable().optional(),
      won: z.number().nullable().optional(),
      drawn: z.number().nullable().optional(),
      lost: z.number().nullable().optional(),
      goalsFor: z.number().nullable().optional(),
      goalsAgainst: z.number().nullable().optional(),
      points: z.number().nullable().optional(),
    })),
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

const matches = defineCollection({
  loader: glob({
    base: "./src/content/matches",
    pattern: "**/*.yaml",
  }),
  schema: z.object({
    date: z.coerce.date(),
    kickOff: z.string(),
    homeTeam: z.string(),
    awayTeam: z.string(),
    homeTeamLogo: z.string().nullable().optional(),
    awayTeamLogo: z.string().nullable().optional(),
    venue: z.string(),
    status: z.enum([
      "scheduled",
      "completed",
      "postponed",
      "cancelled",
    ]),
    homeScore: z.number().nullable().optional(),
    awayScore: z.number().nullable().optional(),
  }),
});

const homePage = defineCollection({
  loader: glob({
    base: "./src/content/home-page",
    pattern: "home-page.yaml",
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
      backgroundImage: z.string(),
      backgroundImageAlt: z.string(),
      primaryButtonText: z.string(),
      primaryButtonLink: z.string(),
      secondaryButtonText: z.string(),
      secondaryButtonLink: z.string(),
      bottomLeft: z.string(),
      bottomRight: z.string(),
      sideText: z.string(),
    }),
    fixtureSection: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      viewAllText: z.string(),
      competitionName: z.string(),
      competitionSeason: z.string(),
      competitionZone: z.string(),
      emptyHeading: z.string(),
      emptyDescription: z.string(),
      footerText: z.string(),
      footerLinkText: z.string(),
    }),
    about: z.object({
      image: z.string(),
      imageAlt: z.string(),
      imageCaptionLine1: z.string(),
      imageCaptionLine2: z.string(),
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingLine2: z.string(),
      headingHighlight: z.string(),
      paragraphs: z.array(z.string()),
      buttonText: z.string(),
      buttonLink: z.string(),
    }),
    teamsSection: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      visualImage: z.string().optional(),
      visualImageAlt: z.string().optional(),
      teams: z.array(z.object({
        number: z.string(),
        name: z.string(),
        description: z.string(),
        link: z.string(),
        buttonText: z.string(),
        status: z.string(),
        className: z.string(),
      })),
    }),
    newsSection: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      viewAllText: z.string(),
      featureEyebrow: z.string(),
      featureHeading: z.string(),
      featureDescription: z.string(),
      featureButtonText: z.string(),
      featureButtonLink: z.string(),
      featureVisualText: z.string(),
      featureVisualImage: z.string().optional(),
      featureVisualImageAlt: z.string().optional(),
      featureVisualCaption: z.string(),
      quickLinks: z.array(z.object({
        number: z.string(),
        title: z.string(),
        description: z.string(),
        link: z.string(),
      })),
    }),
    newsletter: z.object({
      eyebrow: z.string(),
      heading: z.string(),
      description: z.string(),
      emailLabel: z.string(),
      emailPlaceholder: z.string(),
      buttonText: z.string(),
      interestsLegend: z.string(),
      interests: z.array(z.object({
        label: z.string(),
        value: z.string(),
      })),
      note: z.string(),
      visualText: z.string(),
      visualCaption: z.string(),
    }),
    partners: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
      visualPlus: z.string(),
      visualWord: z.string(),
      visualCaption: z.string(),
    }),
    support: z.object({
      eyebrow: z.string(),
      headingLine1: z.string(),
      headingHighlight: z.string(),
      description: z.string(),
      primaryButtonText: z.string(),
      primaryButtonLink: z.string(),
      secondaryButtonText: z.string(),
      secondaryButtonLink: z.string(),
      visualMark: z.string(),
    }),
  }),
});


const fanShop = defineCollection({
  loader: glob({
    base: "./src/content/fan-shop",
    pattern: "fan-shop.yaml",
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
      backgroundImage: z.string(),
      backgroundImageAlt: z.string(),
      buttonText: z.string(),
      buttonLink: z.string(),
      statusText: z.string(),
    }),
  }),
});


const products = defineCollection({
  loader: glob({
    base: "./src/content/products",
    pattern: "*.yaml",
  }),

  schema: z.object({
    name: z.string(),
    description: z.string(),

    sku: z.string().optional(),

    price: z.number().positive(),

    // Flexible product categories
    category: z.string().min(1),

    image: z.string(),
    gallery: z.array(z.string()).default([]),

    sizes: z.array(z.string()).default([]),
    colours: z.array(z.string()).default([]),

    stockQuantity: z.number().int().min(0).default(0),

    featured: z.boolean().default(false),

    status: z.enum([
      "draft",
      "published",
    ]).default("draft"),
  }),
});


export const collections = {
  support,
  contact,
  partners,
  newsPage,
  news,
  aboutOverview,
  gallery,
  seniorTeam,
  academies,
  womenTeam,
  matchCenter,
  matches,
  fanShop,
  products,
  homePage,
};
