import { z } from 'zod';
export const PostGroupByResultSchema = z.array(z.object({
  id: z.number().int(),
  title: z.string(),
  content: z.string(),
  published: z.boolean(),
  authorId: z.number().int(),
  _count: z.object({
    id: z.number(),
    title: z.number(),
    content: z.number(),
    published: z.number(),
    author: z.number(),
    authorId: z.number()
  }).optional(),
  _sum: z.object({
    id: z.number().nullable(),
    authorId: z.number().nullable()
  }).nullable().optional(),
  _avg: z.object({
    id: z.number().nullable(),
    authorId: z.number().nullable()
  }).nullable().optional(),
  _min: z.object({
    id: z.number().int().nullable(),
    title: z.string().nullable(),
    content: z.string().nullable(),
    authorId: z.number().int().nullable()
  }).nullable().optional(),
  _max: z.object({
    id: z.number().int().nullable(),
    title: z.string().nullable(),
    content: z.string().nullable(),
    authorId: z.number().int().nullable()
  }).nullable().optional()
}));