import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { MaintenanceAnswerBooleanCountOrderByAggregateInputObjectSchema } from './MaintenanceAnswerBooleanCountOrderByAggregateInput.schema';
import { MaintenanceAnswerBooleanMaxOrderByAggregateInputObjectSchema } from './MaintenanceAnswerBooleanMaxOrderByAggregateInput.schema';
import { MaintenanceAnswerBooleanMinOrderByAggregateInputObjectSchema } from './MaintenanceAnswerBooleanMinOrderByAggregateInput.schema'

export const MaintenanceAnswerBooleanOrderByWithAggregationInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanOrderByWithAggregationInput, Prisma.MaintenanceAnswerBooleanOrderByWithAggregationInput> = z.object({
  id: SortOrderSchema.optional(),
  value: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  protocolId: SortOrderSchema.optional(),
  questionId: SortOrderSchema.optional(),
  _count: z.lazy(() => MaintenanceAnswerBooleanCountOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceAnswerBooleanMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceAnswerBooleanMinOrderByAggregateInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerBooleanOrderByWithAggregationInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  value: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  protocolId: SortOrderSchema.optional(),
  questionId: SortOrderSchema.optional(),
  _count: z.lazy(() => MaintenanceAnswerBooleanCountOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceAnswerBooleanMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceAnswerBooleanMinOrderByAggregateInputObjectSchema).optional()
}).strict();
