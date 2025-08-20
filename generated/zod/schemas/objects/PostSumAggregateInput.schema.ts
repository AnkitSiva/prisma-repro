import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const PostSumAggregateInputObjectSchema: z.ZodType<Prisma.PostSumAggregateInputType, Prisma.PostSumAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  authorId: z.literal(true).optional()
}).strict();
export const PostSumAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  authorId: z.literal(true).optional()
}).strict();
