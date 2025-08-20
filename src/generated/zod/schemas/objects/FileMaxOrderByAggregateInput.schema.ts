import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const FileMaxOrderByAggregateInputObjectSchema: z.ZodType<Prisma.FileMaxOrderByAggregateInput, Prisma.FileMaxOrderByAggregateInput> = z.object({
  id: SortOrderSchema.optional(),
  filename: SortOrderSchema.optional(),
  originalName: SortOrderSchema.optional(),
  url: SortOrderSchema.optional(),
  type: SortOrderSchema.optional(),
  size: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  equipmentId: SortOrderSchema.optional(),
  maintenanceId: SortOrderSchema.optional()
}).strict();
export const FileMaxOrderByAggregateInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  filename: SortOrderSchema.optional(),
  originalName: SortOrderSchema.optional(),
  url: SortOrderSchema.optional(),
  type: SortOrderSchema.optional(),
  size: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  equipmentId: SortOrderSchema.optional(),
  maintenanceId: SortOrderSchema.optional()
}).strict();
