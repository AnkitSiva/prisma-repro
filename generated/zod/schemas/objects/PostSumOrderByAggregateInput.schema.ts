import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const PostSumOrderByAggregateInputObjectSchema: z.ZodType<Prisma.PostSumOrderByAggregateInput, Prisma.PostSumOrderByAggregateInput> = z.object({
  id: SortOrderSchema.optional(),
  authorId: SortOrderSchema.optional()
}).strict();
export const PostSumOrderByAggregateInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  authorId: SortOrderSchema.optional()
}).strict();
