import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceAnswerDateOrderByRelationAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateOrderByRelationAggregateInput, Prisma.MaintenanceAnswerDateOrderByRelationAggregateInput> = z.object({
  _count: SortOrderSchema.optional()
}).strict();
export const MaintenanceAnswerDateOrderByRelationAggregateInputObjectZodSchema = z.object({
  _count: SortOrderSchema.optional()
}).strict();
