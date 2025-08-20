import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceProtocolCountOrderByAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCountOrderByAggregateInput, Prisma.MaintenanceProtocolCountOrderByAggregateInput> = z.object({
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
export const MaintenanceProtocolCountOrderByAggregateInputObjectZodSchema = z.object({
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
