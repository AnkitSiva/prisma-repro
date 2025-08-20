import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceAnswerBooleanOrderByRelationAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanOrderByRelationAggregateInput, Prisma.MaintenanceAnswerBooleanOrderByRelationAggregateInput> = z.object({
  _count: SortOrderSchema.optional()
}).strict();
export const MaintenanceAnswerBooleanOrderByRelationAggregateInputObjectZodSchema = z.object({
  _count: SortOrderSchema.optional()
}).strict();
