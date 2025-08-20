import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceArgsObjectSchema } from './MaintenanceArgs.schema';
import { UserArgsObjectSchema } from './UserArgs.schema'

export const MaintenanceAuditLogSelectObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogSelect, Prisma.MaintenanceAuditLogSelect> = z.object({
  id: z.boolean().optional(),
  action: z.boolean().optional(),
  oldValue: z.boolean().optional(),
  newValue: z.boolean().optional(),
  description: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  maintenance: z.union([z.boolean(), z.lazy(() => MaintenanceArgsObjectSchema)]).optional(),
  maintenanceId: z.boolean().optional(),
  user: z.union([z.boolean(), z.lazy(() => UserArgsObjectSchema)]).optional(),
  userId: z.boolean().optional()
}).strict();
export const MaintenanceAuditLogSelectObjectZodSchema = z.object({
  id: z.boolean().optional(),
  action: z.boolean().optional(),
  oldValue: z.boolean().optional(),
  newValue: z.boolean().optional(),
  description: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  maintenance: z.union([z.boolean(), z.lazy(() => MaintenanceArgsObjectSchema)]).optional(),
  maintenanceId: z.boolean().optional(),
  user: z.union([z.boolean(), z.lazy(() => UserArgsObjectSchema)]).optional(),
  userId: z.boolean().optional()
}).strict();
