import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceMaxOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceMaxOrderByAggregateInput, Prisma.MaintenanceMaxOrderByAggregateInput> = z.object({
  id: SortOrderSchema.optional(),
  scheduledAt: SortOrderSchema.optional(),
  completedAt: SortOrderSchema.optional(),
  status: SortOrderSchema.optional(),
  notes: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  equipmentId: SortOrderSchema.optional(),
  maintenanceTypeId: SortOrderSchema.optional(),
  assignedToId: SortOrderSchema.optional()
}).strict();
export const MaintenanceMaxOrderByAggregateInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  scheduledAt: SortOrderSchema.optional(),
  completedAt: SortOrderSchema.optional(),
  status: SortOrderSchema.optional(),
  notes: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  equipmentId: SortOrderSchema.optional(),
  maintenanceTypeId: SortOrderSchema.optional(),
  assignedToId: SortOrderSchema.optional()
}).strict();
