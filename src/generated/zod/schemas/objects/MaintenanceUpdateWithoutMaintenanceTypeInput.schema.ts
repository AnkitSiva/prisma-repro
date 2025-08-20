import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { NullableDateTimeFieldUpdateOperationsInputObjectSchema } from './NullableDateTimeFieldUpdateOperationsInput.schema';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema';
import { EnumMaintenanceStatusFieldUpdateOperationsInputObjectSchema } from './EnumMaintenanceStatusFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { EquipmentUpdateOneRequiredWithoutMaintenancesNestedInputObjectSchema } from './EquipmentUpdateOneRequiredWithoutMaintenancesNestedInput.schema';
import { UserUpdateOneWithoutAssignedMaintenancesNestedInputObjectSchema } from './UserUpdateOneWithoutAssignedMaintenancesNestedInput.schema';
import { FileUpdateManyWithoutMaintenanceNestedInputObjectSchema } from './FileUpdateManyWithoutMaintenanceNestedInput.schema';
import { MaintenanceProtocolUpdateManyWithoutMaintenanceNestedInputObjectSchema } from './MaintenanceProtocolUpdateManyWithoutMaintenanceNestedInput.schema';
import { MaintenanceAuditLogUpdateManyWithoutMaintenanceNestedInputObjectSchema } from './MaintenanceAuditLogUpdateManyWithoutMaintenanceNestedInput.schema'

export const MaintenanceUpdateWithoutMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceUpdateWithoutMaintenanceTypeInput, Prisma.MaintenanceUpdateWithoutMaintenanceTypeInput> = z.object({
  scheduledAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  completedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  status: z.union([MaintenanceStatusSchema, z.lazy(() => EnumMaintenanceStatusFieldUpdateOperationsInputObjectSchema)]).optional(),
  notes: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  equipment: z.lazy(() => EquipmentUpdateOneRequiredWithoutMaintenancesNestedInputObjectSchema).optional(),
  assignedTo: z.lazy(() => UserUpdateOneWithoutAssignedMaintenancesNestedInputObjectSchema).optional(),
  files: z.lazy(() => FileUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional(),
  protocols: z.lazy(() => MaintenanceProtocolUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional(),
  auditLogs: z.lazy(() => MaintenanceAuditLogUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceUpdateWithoutMaintenanceTypeInputObjectZodSchema = z.object({
  scheduledAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  completedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  status: z.union([MaintenanceStatusSchema, z.lazy(() => EnumMaintenanceStatusFieldUpdateOperationsInputObjectSchema)]).optional(),
  notes: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  equipment: z.lazy(() => EquipmentUpdateOneRequiredWithoutMaintenancesNestedInputObjectSchema).optional(),
  assignedTo: z.lazy(() => UserUpdateOneWithoutAssignedMaintenancesNestedInputObjectSchema).optional(),
  files: z.lazy(() => FileUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional(),
  protocols: z.lazy(() => MaintenanceProtocolUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional(),
  auditLogs: z.lazy(() => MaintenanceAuditLogUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional()
}).strict();
