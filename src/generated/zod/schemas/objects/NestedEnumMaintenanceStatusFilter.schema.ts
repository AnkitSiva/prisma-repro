import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema'

export const NestedEnumMaintenanceStatusFilterObjectSchema: z.ZodType<Prisma.NestedEnumMaintenanceStatusFilter, Prisma.NestedEnumMaintenanceStatusFilter> = z.object({
  equals: MaintenanceStatusSchema.optional(),
  in: MaintenanceStatusSchema.array().optional(),
  notIn: MaintenanceStatusSchema.array().optional(),
  not: z.union([MaintenanceStatusSchema, z.lazy(() => NestedEnumMaintenanceStatusFilterObjectSchema)]).optional()
}).strict();
export const NestedEnumMaintenanceStatusFilterObjectZodSchema = z.object({
  equals: MaintenanceStatusSchema.optional(),
  in: MaintenanceStatusSchema.array().optional(),
  notIn: MaintenanceStatusSchema.array().optional(),
  not: z.union([MaintenanceStatusSchema, z.lazy(() => NestedEnumMaintenanceStatusFilterObjectSchema)]).optional()
}).strict();
