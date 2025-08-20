import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceProtocolMinOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolMinOrderByAggregateInput, Prisma.MaintenanceProtocolMinOrderByAggregateInput> = z.object({
  id: SortOrderSchema.optional(),
  revision: SortOrderSchema.optional(),
  signatureUrl: SortOrderSchema.optional(),
  signedAt: SortOrderSchema.optional(),
  signedBy: SortOrderSchema.optional(),
  completedAt: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  maintenanceId: SortOrderSchema.optional(),
  createdById: SortOrderSchema.optional()
}).strict();
export const MaintenanceProtocolMinOrderByAggregateInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  revision: SortOrderSchema.optional(),
  signatureUrl: SortOrderSchema.optional(),
  signedAt: SortOrderSchema.optional(),
  signedBy: SortOrderSchema.optional(),
  completedAt: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  maintenanceId: SortOrderSchema.optional(),
  createdById: SortOrderSchema.optional()
}).strict();
