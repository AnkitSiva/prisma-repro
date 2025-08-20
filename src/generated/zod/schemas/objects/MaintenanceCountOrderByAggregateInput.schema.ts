import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceCountOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceCountOrderByAggregateInput, Prisma.MaintenanceCountOrderByAggregateInput> = z.object({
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
export const MaintenanceCountOrderByAggregateInputObjectZodSchema = z.object({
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
