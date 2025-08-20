import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const PostUncheckedCreateInputObjectSchema: z.ZodType<Prisma.PostUncheckedCreateInput, Prisma.PostUncheckedCreateInput> = z.object({
  id: z.number().int().optional(),
  title: z.string(),
  content: z.string().nullish(),
  published: z.boolean().optional(),
  authorId: z.number().int()
}).strict();
export const PostUncheckedCreateInputObjectZodSchema = z.object({
  id: z.number().int().optional(),
  title: z.string(),
  content: z.string().nullish(),
  published: z.boolean().optional(),
  authorId: z.number().int()
}).strict();
