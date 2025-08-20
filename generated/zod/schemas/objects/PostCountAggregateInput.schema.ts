import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const PostCountAggregateInputObjectSchema: z.ZodType<Prisma.PostCountAggregateInputType, Prisma.PostCountAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  title: z.literal(true).optional(),
  content: z.literal(true).optional(),
  published: z.literal(true).optional(),
  authorId: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
export const PostCountAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  title: z.literal(true).optional(),
  content: z.literal(true).optional(),
  published: z.literal(true).optional(),
  authorId: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
