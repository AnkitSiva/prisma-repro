import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { NullableDateTimeFieldUpdateOperationsInputObjectSchema } from './NullableDateTimeFieldUpdateOperationsInput.schema';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema';
import { EnumMaintenanceStatusFieldUpdateOperationsInputObjectSchema } from './EnumMaintenanceStatusFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { MaintenanceTypeUpdateOneRequiredWithoutMaintenancesNestedInputObjectSchema } from './MaintenanceTypeUpdateOneRequiredWithoutMaintenancesNestedInput.schema';
import { UserUpdateOneWithoutAssignedMaintenancesNestedInputObjectSchema } from './UserUpdateOneWithoutAssignedMaintenancesNestedInput.schema';
import { FileUpdateManyWithoutMaintenanceNestedInputObjectSchema } from './FileUpdateManyWithoutMaintenanceNestedInput.schema';
import { MaintenanceProtocolUpdateManyWithoutMaintenanceNestedInputObjectSchema } from './MaintenanceProtocolUpdateManyWithoutMaintenanceNestedInput.schema';
import { MaintenanceAuditLogUpdateManyWithoutMaintenanceNestedInputObjectSchema } from './MaintenanceAuditLogUpdateManyWithoutMaintenanceNestedInput.schema'

export const MaintenanceUpdateWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceUpdateWithoutEquipmentInput, Prisma.MaintenanceUpdateWithoutEquipmentInput> = z.object({
  scheduledAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  completedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  status: z.union([MaintenanceStatusSchema, z.lazy(() => EnumMaintenanceStatusFieldUpdateOperationsInputObjectSchema)]).optional(),
  notes: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  maintenanceType: z.lazy(() => MaintenanceTypeUpdateOneRequiredWithoutMaintenancesNestedInputObjectSchema).optional(),
  assignedTo: z.lazy(() => UserUpdateOneWithoutAssignedMaintenancesNestedInputObjectSchema).optional(),
  files: z.lazy(() => FileUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional(),
  protocols: z.lazy(() => MaintenanceProtocolUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional(),
  auditLogs: z.lazy(() => MaintenanceAuditLogUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceUpdateWithoutEquipmentInputObjectZodSchema = z.object({
  scheduledAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  completedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  status: z.union([MaintenanceStatusSchema, z.lazy(() => EnumMaintenanceStatusFieldUpdateOperationsInputObjectSchema)]).optional(),
  notes: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  maintenanceType: z.lazy(() => MaintenanceTypeUpdateOneRequiredWithoutMaintenancesNestedInputObjectSchema).optional(),
  assignedTo: z.lazy(() => UserUpdateOneWithoutAssignedMaintenancesNestedInputObjectSchema).optional(),
  files: z.lazy(() => FileUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional(),
  protocols: z.lazy(() => MaintenanceProtocolUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional(),
  auditLogs: z.lazy(() => MaintenanceAuditLogUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional()
}).strict();
