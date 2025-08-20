import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const PostAvgAggregateInputObjectSchema: z.ZodType<Prisma.PostAvgAggregateInputType, Prisma.PostAvgAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  authorId: z.literal(true).optional()
}).strict();
export const PostAvgAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  authorId: z.literal(true).optional()
}).strict();
