import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const PostCreateManyInputObjectSchema: z.ZodType<Prisma.PostCreateManyInput, Prisma.PostCreateManyInput> = z.object({
  id: z.number().int().optional(),
  title: z.string(),
  content: z.string().nullish(),
  published: z.boolean().optional(),
  authorId: z.number().int()
}).strict();
export const PostCreateManyInputObjectZodSchema = z.object({
  id: z.number().int().optional(),
  title: z.string(),
  content: z.string().nullish(),
  published: z.boolean().optional(),
  authorId: z.number().int()
}).strict();
