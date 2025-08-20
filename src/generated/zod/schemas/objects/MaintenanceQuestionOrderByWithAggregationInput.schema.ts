import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { MaintenanceQuestionCountOrderByAggregateInputObjectSchema } from './MaintenanceQuestionCountOrderByAggregateInput.schema';
import { MaintenanceQuestionAvgOrderByAggregateInputObjectSchema } from './MaintenanceQuestionAvgOrderByAggregateInput.schema';
import { MaintenanceQuestionMaxOrderByAggregateInputObjectSchema } from './MaintenanceQuestionMaxOrderByAggregateInput.schema';
import { MaintenanceQuestionMinOrderByAggregateInputObjectSchema } from './MaintenanceQuestionMinOrderByAggregateInput.schema';
import { MaintenanceQuestionSumOrderByAggregateInputObjectSchema } from './MaintenanceQuestionSumOrderByAggregateInput.schema'

export const MaintenanceQuestionOrderByWithAggregationInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionOrderByWithAggregationInput, Prisma.MaintenanceQuestionOrderByWithAggregationInput> = z.object({
  id: SortOrderSchema.optional(),
  text: SortOrderSchema.optional(),
  type: SortOrderSchema.optional(),
  required: SortOrderSchema.optional(),
  order: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  maintenanceTypeId: SortOrderSchema.optional(),
  _count: z.lazy(() => MaintenanceQuestionCountOrderByAggregateInputObjectSchema).optional(),
  _avg: z.lazy(() => MaintenanceQuestionAvgOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceQuestionMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceQuestionMinOrderByAggregateInputObjectSchema).optional(),
  _sum: z.lazy(() => MaintenanceQuestionSumOrderByAggregateInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionOrderByWithAggregationInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  text: SortOrderSchema.optional(),
  type: SortOrderSchema.optional(),
  required: SortOrderSchema.optional(),
  order: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  maintenanceTypeId: SortOrderSchema.optional(),
  _count: z.lazy(() => MaintenanceQuestionCountOrderByAggregateInputObjectSchema).optional(),
  _avg: z.lazy(() => MaintenanceQuestionAvgOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceQuestionMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceQuestionMinOrderByAggregateInputObjectSchema).optional(),
  _sum: z.lazy(() => MaintenanceQuestionSumOrderByAggregateInputObjectSchema).optional()
}).strict();
