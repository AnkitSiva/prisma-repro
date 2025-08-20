import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema';
import { NestedEnumMaintenanceStatusWithAggregatesFilterObjectSchema } from './NestedEnumMaintenanceStatusWithAggregatesFilter.schema';
import { NestedIntFilterObjectSchema } from './NestedIntFilter.schema';
import { NestedEnumMaintenanceStatusFilterObjectSchema } from './NestedEnumMaintenanceStatusFilter.schema'

export const EnumMaintenanceStatusWithAggregatesFilterObjectSchema: z.ZodType<Prisma.EnumMaintenanceStatusWithAggregatesFilter, Prisma.EnumMaintenanceStatusWithAggregatesFilter> = z.object({
  equals: MaintenanceStatusSchema.optional(),
  in: MaintenanceStatusSchema.array().optional(),
  notIn: MaintenanceStatusSchema.array().optional(),
  not: z.union([MaintenanceStatusSchema, z.lazy(() => NestedEnumMaintenanceStatusWithAggregatesFilterObjectSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterObjectSchema).optional(),
  _min: z.lazy(() => NestedEnumMaintenanceStatusFilterObjectSchema).optional(),
  _max: z.lazy(() => NestedEnumMaintenanceStatusFilterObjectSchema).optional()
}).strict();
export const EnumMaintenanceStatusWithAggregatesFilterObjectZodSchema = z.object({
  equals: MaintenanceStatusSchema.optional(),
  in: MaintenanceStatusSchema.array().optional(),
  notIn: MaintenanceStatusSchema.array().optional(),
  not: z.union([MaintenanceStatusSchema, z.lazy(() => NestedEnumMaintenanceStatusWithAggregatesFilterObjectSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterObjectSchema).optional(),
  _min: z.lazy(() => NestedEnumMaintenanceStatusFilterObjectSchema).optional(),
  _max: z.lazy(() => NestedEnumMaintenanceStatusFilterObjectSchema).optional()
}).strict();
