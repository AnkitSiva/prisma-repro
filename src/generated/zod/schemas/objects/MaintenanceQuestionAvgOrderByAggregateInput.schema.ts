import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceQuestionAvgOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionAvgOrderByAggregateInput, Prisma.MaintenanceQuestionAvgOrderByAggregateInput> = z.object({
  order: SortOrderSchema.optional()
}).strict();
export const MaintenanceQuestionAvgOrderByAggregateInputObjectZodSchema = z.object({
  order: SortOrderSchema.optional()
}).strict();
