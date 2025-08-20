import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { MaintenanceAnswerDateCountOrderByAggregateInputObjectSchema } from './MaintenanceAnswerDateCountOrderByAggregateInput.schema';
import { MaintenanceAnswerDateMaxOrderByAggregateInputObjectSchema } from './MaintenanceAnswerDateMaxOrderByAggregateInput.schema';
import { MaintenanceAnswerDateMinOrderByAggregateInputObjectSchema } from './MaintenanceAnswerDateMinOrderByAggregateInput.schema'

export const MaintenanceAnswerDateOrderByWithAggregationInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateOrderByWithAggregationInput, Prisma.MaintenanceAnswerDateOrderByWithAggregationInput> = z.object({
  id: SortOrderSchema.optional(),
  value: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  protocolId: SortOrderSchema.optional(),
  questionId: SortOrderSchema.optional(),
  _count: z.lazy(() => MaintenanceAnswerDateCountOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceAnswerDateMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceAnswerDateMinOrderByAggregateInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerDateOrderByWithAggregationInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  value: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  protocolId: SortOrderSchema.optional(),
  questionId: SortOrderSchema.optional(),
  _count: z.lazy(() => MaintenanceAnswerDateCountOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceAnswerDateMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceAnswerDateMinOrderByAggregateInputObjectSchema).optional()
}).strict();
