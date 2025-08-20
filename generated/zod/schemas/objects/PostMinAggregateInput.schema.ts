import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const PostMinAggregateInputObjectSchema: z.ZodType<Prisma.PostMinAggregateInputType, Prisma.PostMinAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  title: z.literal(true).optional(),
  content: z.literal(true).optional(),
  published: z.literal(true).optional(),
  authorId: z.literal(true).optional()
}).strict();
export const PostMinAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  title: z.literal(true).optional(),
  content: z.literal(true).optional(),
  published: z.literal(true).optional(),
  authorId: z.literal(true).optional()
}).strict();
