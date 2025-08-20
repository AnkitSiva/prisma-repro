import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateNestedOneWithoutAuditLogsInputObjectSchema } from './MaintenanceCreateNestedOneWithoutAuditLogsInput.schema'

export const MaintenanceAuditLogCreateWithoutUserInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogCreateWithoutUserInput, Prisma.MaintenanceAuditLogCreateWithoutUserInput> = z.object({
  id: z.string().optional(),
  action: z.string(),
  oldValue: z.string().nullish(),
  newValue: z.string().nullish(),
  description: z.string().nullish(),
  createdAt: z.date().optional(),
  maintenance: z.lazy(() => MaintenanceCreateNestedOneWithoutAuditLogsInputObjectSchema)
}).strict();
export const MaintenanceAuditLogCreateWithoutUserInputObjectZodSchema = z.object({
  id: z.string().optional(),
  action: z.string(),
  oldValue: z.string().nullish(),
  newValue: z.string().nullish(),
  description: z.string().nullish(),
  createdAt: z.date().optional(),
  maintenance: z.lazy(() => MaintenanceCreateNestedOneWithoutAuditLogsInputObjectSchema)
}).strict();
