import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema'

export const MaintenanceAuditLogOrderByRelationAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogOrderByRelationAggregateInput, Prisma.MaintenanceAuditLogOrderByRelationAggregateInput> = z.object({
  _count: SortOrderSchema.optional()
}).strict();
export const MaintenanceAuditLogOrderByRelationAggregateInputObjectZodSchema = z.object({
  _count: SortOrderSchema.optional()
}).strict();
