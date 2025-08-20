import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceProtocolOrderByRelationAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolOrderByRelationAggregateInput, Prisma.MaintenanceProtocolOrderByRelationAggregateInput> = z.object({
  _count: SortOrderSchema.optional()
}).strict();
export const MaintenanceProtocolOrderByRelationAggregateInputObjectZodSchema = z.object({
  _count: SortOrderSchema.optional()
}).strict();
