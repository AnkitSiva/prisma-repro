import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema';
import { FileUncheckedCreateNestedManyWithoutMaintenanceInputObjectSchema } from './FileUncheckedCreateNestedManyWithoutMaintenanceInput.schema';
import { MaintenanceProtocolUncheckedCreateNestedManyWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolUncheckedCreateNestedManyWithoutMaintenanceInput.schema'

export const MaintenanceUncheckedCreateWithoutAuditLogsInputObjectSchema: z.ZodType<Prisma.MaintenanceUncheckedCreateWithoutAuditLogsInput, Prisma.MaintenanceUncheckedCreateWithoutAuditLogsInput> = z.object({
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
  files: z.lazy(() => FileUncheckedCreateNestedManyWithoutMaintenanceInputObjectSchema).optional(),
  protocols: z.lazy(() => MaintenanceProtocolUncheckedCreateNestedManyWithoutMaintenanceInputObjectSchema).optional()
}).strict();
export const MaintenanceUncheckedCreateWithoutAuditLogsInputObjectZodSchema = z.object({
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
  files: z.lazy(() => FileUncheckedCreateNestedManyWithoutMaintenanceInputObjectSchema).optional(),
  protocols: z.lazy(() => MaintenanceProtocolUncheckedCreateNestedManyWithoutMaintenanceInputObjectSchema).optional()
}).strict();
