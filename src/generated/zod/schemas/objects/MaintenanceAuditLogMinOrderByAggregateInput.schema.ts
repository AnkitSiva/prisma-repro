import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceAuditLogMinOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogMinOrderByAggregateInput, Prisma.MaintenanceAuditLogMinOrderByAggregateInput> = z.object({
  id: SortOrderSchema.optional(),
  action: SortOrderSchema.optional(),
  oldValue: SortOrderSchema.optional(),
  newValue: SortOrderSchema.optional(),
  description: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  maintenanceId: SortOrderSchema.optional(),
  userId: SortOrderSchema.optional()
}).strict();
export const MaintenanceAuditLogMinOrderByAggregateInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  action: SortOrderSchema.optional(),
  oldValue: SortOrderSchema.optional(),
  newValue: SortOrderSchema.optional(),
  description: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  maintenanceId: SortOrderSchema.optional(),
  userId: SortOrderSchema.optional()
}).strict();
