import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceAnswerBooleanMaxOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanMaxOrderByAggregateInput, Prisma.MaintenanceAnswerBooleanMaxOrderByAggregateInput> = z.object({
  id: SortOrderSchema.optional(),
  value: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  protocolId: SortOrderSchema.optional(),
  questionId: SortOrderSchema.optional()
}).strict();
export const MaintenanceAnswerBooleanMaxOrderByAggregateInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  value: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  protocolId: SortOrderSchema.optional(),
  questionId: SortOrderSchema.optional()
}).strict();
