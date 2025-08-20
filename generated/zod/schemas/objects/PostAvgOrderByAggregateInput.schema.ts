import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const PostAvgOrderByAggregateInputObjectSchema: z.ZodType<Prisma.PostAvgOrderByAggregateInput, Prisma.PostAvgOrderByAggregateInput> = z.object({
  id: SortOrderSchema.optional(),
  authorId: SortOrderSchema.optional()
}).strict();
export const PostAvgOrderByAggregateInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  authorId: SortOrderSchema.optional()
}).strict();
