import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceQuestionOrderByRelationAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionOrderByRelationAggregateInput, Prisma.MaintenanceQuestionOrderByRelationAggregateInput> = z.object({
  _count: SortOrderSchema.optional()
}).strict();
export const MaintenanceQuestionOrderByRelationAggregateInputObjectZodSchema = z.object({
  _count: SortOrderSchema.optional()
}).strict();
