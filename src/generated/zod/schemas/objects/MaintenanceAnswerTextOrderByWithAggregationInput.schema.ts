import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { MaintenanceAnswerTextCountOrderByAggregateInputObjectSchema } from './MaintenanceAnswerTextCountOrderByAggregateInput.schema';
import { MaintenanceAnswerTextMaxOrderByAggregateInputObjectSchema } from './MaintenanceAnswerTextMaxOrderByAggregateInput.schema';
import { MaintenanceAnswerTextMinOrderByAggregateInputObjectSchema } from './MaintenanceAnswerTextMinOrderByAggregateInput.schema'

export const MaintenanceAnswerTextOrderByWithAggregationInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextOrderByWithAggregationInput, Prisma.MaintenanceAnswerTextOrderByWithAggregationInput> = z.object({
  id: SortOrderSchema.optional(),
  value: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  protocolId: SortOrderSchema.optional(),
  questionId: SortOrderSchema.optional(),
  _count: z.lazy(() => MaintenanceAnswerTextCountOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceAnswerTextMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceAnswerTextMinOrderByAggregateInputObjectSchema).optional()
}).strict();
export const MaintenanceAnswerTextOrderByWithAggregationInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  value: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  protocolId: SortOrderSchema.optional(),
  questionId: SortOrderSchema.optional(),
  _count: z.lazy(() => MaintenanceAnswerTextCountOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceAnswerTextMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceAnswerTextMinOrderByAggregateInputObjectSchema).optional()
}).strict();
