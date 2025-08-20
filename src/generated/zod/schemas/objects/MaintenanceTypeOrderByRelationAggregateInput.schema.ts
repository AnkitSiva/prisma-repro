import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceTypeOrderByRelationAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeOrderByRelationAggregateInput, Prisma.MaintenanceTypeOrderByRelationAggregateInput> = z.object({
  _count: SortOrderSchema.optional()
}).strict();
export const MaintenanceTypeOrderByRelationAggregateInputObjectZodSchema = z.object({
  _count: SortOrderSchema.optional()
}).strict();
