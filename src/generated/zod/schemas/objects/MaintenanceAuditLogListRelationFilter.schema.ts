import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogWhereInputObjectSchema } from './MaintenanceAuditLogWhereInput.schema'

export const MaintenanceAuditLogListRelationFilterObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogListRelationFilter, Prisma.MaintenanceAuditLogListRelationFilter> = z.object({
  every: z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceAuditLogListRelationFilterObjectZodSchema = z.object({
  every: z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema).optional(),
  some: z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema).optional(),
  none: z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema).optional()
}).strict();
