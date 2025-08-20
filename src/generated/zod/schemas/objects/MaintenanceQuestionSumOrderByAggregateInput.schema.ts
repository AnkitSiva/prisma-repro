import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceQuestionSumOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionSumOrderByAggregateInput, Prisma.MaintenanceQuestionSumOrderByAggregateInput> = z.object({
  order: SortOrderSchema.optional()
}).strict();
export const MaintenanceQuestionSumOrderByAggregateInputObjectZodSchema = z.object({
  order: SortOrderSchema.optional()
}).strict();
