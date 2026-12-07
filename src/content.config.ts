import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const imagePairItemSchema = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
});

const editorialBlockSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('image-full'),
    src: z.string(),
    alt: z.string(),
    caption: z.string().optional(),
  }),
  z.object({
    type: z.literal('image-pair'),
    images: z.tuple([imagePairItemSchema, imagePairItemSchema]),
  }),
  z.object({
    type: z.literal('callout'),
    eyebrow: z.string().optional(),
    statement: z.string(),
    body: z.string().optional(),
  }),
]);

const caseStudies = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/case-studies' }),
  schema: z.object({
    order: z.number(),
    slug: z.string(),
    date: z.string(),
    client: z.string(),
    title: z.string(),
    serviceTag: z.string(),
    categories: z.array(
      z.enum([
        'Impact & Publications',
        'Data Visualisation',
        'Policy & Advocacy',
        'Identity & Events',
        'Digital & Campaigns',
      ])
    ),
    overview: z.string(),
    outcome: z.string(),
    featured: z.boolean().optional(),
    sector: z.string(),
    visualType: z.enum([
      'sww-impact',
      'over-easy-solar',
      'afrec-energy',
      'plac-policy',
      'aad-event',
      'isuna-states',
      'nwec-wind',
    ]),
    thumbnailSrc: z.string(),
    heroImage: z.string(),
    heroAlt: z.string(),
    heroLead: z.string(),
    shortSummary: z.string(),
    deliverables: z.array(z.string()),
    editorialBlocks: z.array(editorialBlockSchema),
  }),
});

const insights = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/insights' }),
  schema: z.object({
    order: z.number(),
    slug: z.string(),
    category: z.string(),
    title: z.string(),
    excerpt: z.string(),
    readTime: z.string(),
    publishedDate: z.string(),
    featured: z.boolean().optional(),
    imageSrc: z.string(),
    imageAlt: z.string(),
    sections: z.array(
      z.object({
        heading: z.string(),
        body: z.string(),
      })
    ),
    keyTakeaway: z.string(),
  }),
});

export const collections = {
  'case-studies': caseStudies,
  insights,
};
