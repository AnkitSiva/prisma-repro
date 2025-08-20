import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const PostUncheckedCreateWithoutAuthorInputObjectSchema: z.ZodType<Prisma.PostUncheckedCreateWithoutAuthorInput, Prisma.PostUncheckedCreateWithoutAuthorInput> = z.object({
  id: z.number().int().optional(),
  title: z.string(),
  content: z.string().nullish(),
  published: z.boolean().optional()
}).strict();
export const PostUncheckedCreateWithoutAuthorInputObjectZodSchema = z.object({
  id: z.number().int().optional(),
  title: z.string(),
  content: z.string().nullish(),
  published: z.boolean().optional()
}).strict();
