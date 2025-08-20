import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { SortOrderInputObjectSchema } from './SortOrderInput.schema';
import { MaintenanceAuditLogCountOrderByAggregateInputObjectSchema } from './MaintenanceAuditLogCountOrderByAggregateInput.schema';
import { MaintenanceAuditLogMaxOrderByAggregateInputObjectSchema } from './MaintenanceAuditLogMaxOrderByAggregateInput.schema';
import { MaintenanceAuditLogMinOrderByAggregateInputObjectSchema } from './MaintenanceAuditLogMinOrderByAggregateInput.schema'

export const MaintenanceAuditLogOrderByWithAggregationInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogOrderByWithAggregationInput, Prisma.MaintenanceAuditLogOrderByWithAggregationInput> = z.object({
  id: SortOrderSchema.optional(),
  action: SortOrderSchema.optional(),
  oldValue: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  newValue: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  description: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  createdAt: SortOrderSchema.optional(),
  maintenanceId: SortOrderSchema.optional(),
  userId: SortOrderSchema.optional(),
  _count: z.lazy(() => MaintenanceAuditLogCountOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceAuditLogMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceAuditLogMinOrderByAggregateInputObjectSchema).optional()
}).strict();
export const MaintenanceAuditLogOrderByWithAggregationInputObjectZodSchema = z.object({
  id: SortOrderSchema.optional(),
  action: SortOrderSchema.optional(),
  oldValue: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  newValue: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  description: z.union([SortOrderSchema, z.lazy(() => SortOrderInputObjectSchema)]).optional(),
  createdAt: SortOrderSchema.optional(),
  maintenanceId: SortOrderSchema.optional(),
  userId: SortOrderSchema.optional(),
  _count: z.lazy(() => MaintenanceAuditLogCountOrderByAggregateInputObjectSchema).optional(),
  _max: z.lazy(() => MaintenanceAuditLogMaxOrderByAggregateInputObjectSchema).optional(),
  _min: z.lazy(() => MaintenanceAuditLogMinOrderByAggregateInputObjectSchema).optional()
}).strict();
