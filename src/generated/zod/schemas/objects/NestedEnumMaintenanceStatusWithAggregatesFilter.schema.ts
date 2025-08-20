import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema';
import { NestedIntFilterObjectSchema } from './NestedIntFilter.schema';
import { NestedEnumMaintenanceStatusFilterObjectSchema } from './NestedEnumMaintenanceStatusFilter.schema'

export const NestedEnumMaintenanceStatusWithAggregatesFilterObjectSchema: z.ZodType<Prisma.NestedEnumMaintenanceStatusWithAggregatesFilter, Prisma.NestedEnumMaintenanceStatusWithAggregatesFilter> = z.object({
  equals: MaintenanceStatusSchema.optional(),
  in: MaintenanceStatusSchema.array().optional(),
  notIn: MaintenanceStatusSchema.array().optional(),
  not: z.union([MaintenanceStatusSchema, z.lazy(() => NestedEnumMaintenanceStatusWithAggregatesFilterObjectSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterObjectSchema).optional(),
  _min: z.lazy(() => NestedEnumMaintenanceStatusFilterObjectSchema).optional(),
  _max: z.lazy(() => NestedEnumMaintenanceStatusFilterObjectSchema).optional()
}).strict();
export const NestedEnumMaintenanceStatusWithAggregatesFilterObjectZodSchema = z.object({
  equals: MaintenanceStatusSchema.optional(),
  in: MaintenanceStatusSchema.array().optional(),
  notIn: MaintenanceStatusSchema.array().optional(),
  not: z.union([MaintenanceStatusSchema, z.lazy(() => NestedEnumMaintenanceStatusWithAggregatesFilterObjectSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterObjectSchema).optional(),
  _min: z.lazy(() => NestedEnumMaintenanceStatusFilterObjectSchema).optional(),
  _max: z.lazy(() => NestedEnumMaintenanceStatusFilterObjectSchema).optional()
}).strict();
