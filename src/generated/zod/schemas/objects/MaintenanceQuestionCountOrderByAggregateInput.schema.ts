import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceQuestionCountOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCountOrderByAggregateInput, Prisma.MaintenanceQuestionCountOrderByAggregateInput> = z.object({
  id: SortOrderSchema.optional(),
  text: SortOrderSchema.optional(),
  type: SortOrderSchema.optional(),
  required: SortOrderSchema.optional(),
  order: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  maintenanceTypeId: SortOrderSchema.optional()
}).strict();
export const MaintenanceQuestionCountOrderByAggregateInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  text: SortOrderSchema.optional(),
  type: SortOrderSchema.optional(),
  required: SortOrderSchema.optional(),
  order: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  maintenanceTypeId: SortOrderSchema.optional()
}).strict();
