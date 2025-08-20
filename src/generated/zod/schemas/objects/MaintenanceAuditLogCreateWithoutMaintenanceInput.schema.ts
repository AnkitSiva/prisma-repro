import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserCreateNestedOneWithoutMaintenanceAuditLogsInputObjectSchema } from './UserCreateNestedOneWithoutMaintenanceAuditLogsInput.schema'

export const MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogCreateWithoutMaintenanceInput, Prisma.MaintenanceAuditLogCreateWithoutMaintenanceInput> = z.object({
  id: z.string().optional(),
  action: z.string(),
  oldValue: z.string().nullish(),
  newValue: z.string().nullish(),
  description: z.string().nullish(),
  createdAt: z.date().optional(),
  user: z.lazy(() => UserCreateNestedOneWithoutMaintenanceAuditLogsInputObjectSchema)
}).strict();
export const MaintenanceAuditLogCreateWithoutMaintenanceInputObjectZodSchema = z.object({
  id: z.string().optional(),
  action: z.string(),
  oldValue: z.string().nullish(),
  newValue: z.string().nullish(),
  description: z.string().nullish(),
  createdAt: z.date().optional(),
  user: z.lazy(() => UserCreateNestedOneWithoutMaintenanceAuditLogsInputObjectSchema)
}).strict();
