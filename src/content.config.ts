import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 相容 Hexo 的寫法：可留空、可寫單一字串，也可寫清單（含巢狀分類）
const stringList = z.preprocess((value) => {
  if (value === null || value === undefined || value === '') return [];
  const list = Array.isArray(value) ? value.flat() : [value];
  return [...new Set(list.map((item) => String(item).trim()).filter(Boolean))];
}, z.array(z.string()));

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.coerce.string(),
    date: z.coerce.date(),
    description: z.string().nullish(),
    tags: stringList,
    categories: stringList,
    comments: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
