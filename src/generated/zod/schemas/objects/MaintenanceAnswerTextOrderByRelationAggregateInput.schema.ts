import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceAnswerTextOrderByRelationAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextOrderByRelationAggregateInput, Prisma.MaintenanceAnswerTextOrderByRelationAggregateInput> = z.object({
  _count: SortOrderSchema.optional()
}).strict();
export const MaintenanceAnswerTextOrderByRelationAggregateInputObjectZodSchema = z.object({
  _count: SortOrderSchema.optional()
}).strict();
