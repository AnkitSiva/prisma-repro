import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const PostCreateWithoutAuthorInputObjectSchema: z.ZodType<Prisma.PostCreateWithoutAuthorInput, Prisma.PostCreateWithoutAuthorInput> = z.object({
  title: z.string(),
  content: z.string().nullish(),
  published: z.boolean().optional()
}).strict();
export const PostCreateWithoutAuthorInputObjectZodSchema = z.object({
  title: z.string(),
  content: z.string().nullish(),
  published: z.boolean().optional()
}).strict();
