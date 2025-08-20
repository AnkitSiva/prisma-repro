import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const CustomerOrderByRelationAggregateInputObjectSchema: z.ZodType<Prisma.CustomerOrderByRelationAggregateInput, Prisma.CustomerOrderByRelationAggregateInput> = z.object({
  _count: SortOrderSchema.optional()
}).strict();
export const CustomerOrderByRelationAggregateInputObjectZodSchema = z.object({
  _count: SortOrderSchema.optional()
}).strict();
