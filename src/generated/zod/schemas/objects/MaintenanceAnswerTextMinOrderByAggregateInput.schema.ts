import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceAnswerTextMinOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextMinOrderByAggregateInput, Prisma.MaintenanceAnswerTextMinOrderByAggregateInput> = z.object({
  id: SortOrderSchema.optional(),
  value: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  protocolId: SortOrderSchema.optional(),
  questionId: SortOrderSchema.optional()
}).strict();
export const MaintenanceAnswerTextMinOrderByAggregateInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  value: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  protocolId: SortOrderSchema.optional(),
  questionId: SortOrderSchema.optional()
}).strict();
