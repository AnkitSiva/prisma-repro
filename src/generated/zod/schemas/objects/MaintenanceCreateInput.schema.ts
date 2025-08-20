import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema';
import { EquipmentCreateNestedOneWithoutMaintenancesInputObjectSchema } from './EquipmentCreateNestedOneWithoutMaintenancesInput.schema';
import { MaintenanceTypeCreateNestedOneWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeCreateNestedOneWithoutMaintenancesInput.schema';
import { UserCreateNestedOneWithoutAssignedMaintenancesInputObjectSchema } from './UserCreateNestedOneWithoutAssignedMaintenancesInput.schema';
import { FileCreateNestedManyWithoutMaintenanceInputObjectSchema } from './FileCreateNestedManyWithoutMaintenanceInput.schema';
import { MaintenanceProtocolCreateNestedManyWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolCreateNestedManyWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogCreateNestedManyWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogCreateNestedManyWithoutMaintenanceInput.schema'

export const MaintenanceCreateInputObjectSchema: z.ZodType<Prisma.MaintenanceCreateInput, Prisma.MaintenanceCreateInput> = z.object({
  id: z.string().optional(),
  scheduledAt: z.date().nullish(),
  completedAt: z.date().nullish(),
  status: MaintenanceStatusSchema.optional(),
  notes: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentCreateNestedOneWithoutMaintenancesInputObjectSchema),
  maintenanceType: z.lazy(() => MaintenanceTypeCreateNestedOneWithoutMaintenancesInputObjectSchema),
  assignedTo: z.lazy(() => UserCreateNestedOneWithoutAssignedMaintenancesInputObjectSchema).optional(),
  files: z.lazy(() => FileCreateNestedManyWithoutMaintenanceInputObjectSchema).optional(),
  protocols: z.lazy(() => MaintenanceProtocolCreateNestedManyWithoutMaintenanceInputObjectSchema).optional(),
  auditLogs: z.lazy(() => MaintenanceAuditLogCreateNestedManyWithoutMaintenanceInputObjectSchema).optional()
}).strict();
export const MaintenanceCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  scheduledAt: z.date().nullish(),
  completedAt: z.date().nullish(),
  status: MaintenanceStatusSchema.optional(),
  notes: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentCreateNestedOneWithoutMaintenancesInputObjectSchema),
  maintenanceType: z.lazy(() => MaintenanceTypeCreateNestedOneWithoutMaintenancesInputObjectSchema),
  assignedTo: z.lazy(() => UserCreateNestedOneWithoutAssignedMaintenancesInputObjectSchema).optional(),
  files: z.lazy(() => FileCreateNestedManyWithoutMaintenanceInputObjectSchema).optional(),
  protocols: z.lazy(() => MaintenanceProtocolCreateNestedManyWithoutMaintenanceInputObjectSchema).optional(),
  auditLogs: z.lazy(() => MaintenanceAuditLogCreateNestedManyWithoutMaintenanceInputObjectSchema).optional()
}).strict();
