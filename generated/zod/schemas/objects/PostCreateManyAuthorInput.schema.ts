import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const PostCreateManyAuthorInputObjectSchema: z.ZodType<Prisma.PostCreateManyAuthorInput, Prisma.PostCreateManyAuthorInput> = z.object({
  id: z.number().int().optional(),
  title: z.string(),
  content: z.string().nullish(),
  published: z.boolean().optional()
}).strict();
export const PostCreateManyAuthorInputObjectZodSchema = z.object({
  id: z.number().int().optional(),
  title: z.string(),
  content: z.string().nullish(),
  published: z.boolean().optional()
}).strict();
