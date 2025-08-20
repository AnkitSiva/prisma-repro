import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogSelectObjectSchema } from './MaintenanceAuditLogSelect.schema';
import { MaintenanceAuditLogIncludeObjectSchema } from './MaintenanceAuditLogInclude.schema'

export const MaintenanceAuditLogArgsObjectSchema = z.object({
  select: z.lazy(() => MaintenanceAuditLogSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceAuditLogIncludeObjectSchema).optional()
}).strict();
export const MaintenanceAuditLogArgsObjectZodSchema = z.object({
  select: z.lazy(() => MaintenanceAuditLogSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceAuditLogIncludeObjectSchema).optional()
}).strict();
