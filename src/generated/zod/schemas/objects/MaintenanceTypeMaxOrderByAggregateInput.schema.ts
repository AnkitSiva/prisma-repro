import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceTypeMaxOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeMaxOrderByAggregateInput, Prisma.MaintenanceTypeMaxOrderByAggregateInput> = z.object({
  id: SortOrderSchema.optional(),
  name: SortOrderSchema.optional(),
  description: SortOrderSchema.optional(),
  intervalType: SortOrderSchema.optional(),
  intervalValue: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  equipmentId: SortOrderSchema.optional()
}).strict();
export const MaintenanceTypeMaxOrderByAggregateInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  name: SortOrderSchema.optional(),
  description: SortOrderSchema.optional(),
  intervalType: SortOrderSchema.optional(),
  intervalValue: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  equipmentId: SortOrderSchema.optional()
}).strict();
