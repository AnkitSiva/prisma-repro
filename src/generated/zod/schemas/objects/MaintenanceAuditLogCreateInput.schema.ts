import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateNestedOneWithoutAuditLogsInputObjectSchema } from './MaintenanceCreateNestedOneWithoutAuditLogsInput.schema';
import { UserCreateNestedOneWithoutMaintenanceAuditLogsInputObjectSchema } from './UserCreateNestedOneWithoutMaintenanceAuditLogsInput.schema'

export const MaintenanceAuditLogCreateInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogCreateInput, Prisma.MaintenanceAuditLogCreateInput> = z.object({
  id: z.string().optional(),
  action: z.string(),
  oldValue: z.string().nullish(),
  newValue: z.string().nullish(),
  description: z.string().nullish(),
  createdAt: z.date().optional(),
  maintenance: z.lazy(() => MaintenanceCreateNestedOneWithoutAuditLogsInputObjectSchema),
  user: z.lazy(() => UserCreateNestedOneWithoutMaintenanceAuditLogsInputObjectSchema)
}).strict();
export const MaintenanceAuditLogCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  action: z.string(),
  oldValue: z.string().nullish(),
  newValue: z.string().nullish(),
  description: z.string().nullish(),
  createdAt: z.date().optional(),
  maintenance: z.lazy(() => MaintenanceCreateNestedOneWithoutAuditLogsInputObjectSchema),
  user: z.lazy(() => UserCreateNestedOneWithoutMaintenanceAuditLogsInputObjectSchema)
}).strict();
