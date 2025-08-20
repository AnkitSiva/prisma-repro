import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema';
import { MaintenanceProtocolUncheckedCreateNestedManyWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolUncheckedCreateNestedManyWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogUncheckedCreateNestedManyWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogUncheckedCreateNestedManyWithoutMaintenanceInput.schema'

export const MaintenanceUncheckedCreateWithoutFilesInputObjectSchema: z.ZodType<Prisma.MaintenanceUncheckedCreateWithoutFilesInput, Prisma.MaintenanceUncheckedCreateWithoutFilesInput> = z.object({
  id: z.string().optional(),
  scheduledAt: z.date().nullish(),
  completedAt: z.date().nullish(),
  status: MaintenanceStatusSchema.optional(),
  notes: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipmentId: z.string(),
  maintenanceTypeId: z.string(),
  assignedToId: z.string().nullish(),
  protocols: z.lazy(() => MaintenanceProtocolUncheckedCreateNestedManyWithoutMaintenanceInputObjectSchema).optional(),
  auditLogs: z.lazy(() => MaintenanceAuditLogUncheckedCreateNestedManyWithoutMaintenanceInputObjectSchema).optional()
}).strict();
export const MaintenanceUncheckedCreateWithoutFilesInputObjectZodSchema = z.object({
  id: z.string().optional(),
  scheduledAt: z.date().nullish(),
  completedAt: z.date().nullish(),
  status: MaintenanceStatusSchema.optional(),
  notes: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipmentId: z.string(),
  maintenanceTypeId: z.string(),
  assignedToId: z.string().nullish(),
  protocols: z.lazy(() => MaintenanceProtocolUncheckedCreateNestedManyWithoutMaintenanceInputObjectSchema).optional(),
  auditLogs: z.lazy(() => MaintenanceAuditLogUncheckedCreateNestedManyWithoutMaintenanceInputObjectSchema).optional()
}).strict();
