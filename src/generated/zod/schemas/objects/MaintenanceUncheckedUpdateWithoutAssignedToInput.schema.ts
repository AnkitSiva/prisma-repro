import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableDateTimeFieldUpdateOperationsInputObjectSchema } from './NullableDateTimeFieldUpdateOperationsInput.schema';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema';
import { EnumMaintenanceStatusFieldUpdateOperationsInputObjectSchema } from './EnumMaintenanceStatusFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { FileUncheckedUpdateManyWithoutMaintenanceNestedInputObjectSchema } from './FileUncheckedUpdateManyWithoutMaintenanceNestedInput.schema';
import { MaintenanceProtocolUncheckedUpdateManyWithoutMaintenanceNestedInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateManyWithoutMaintenanceNestedInput.schema';
import { MaintenanceAuditLogUncheckedUpdateManyWithoutMaintenanceNestedInputObjectSchema } from './MaintenanceAuditLogUncheckedUpdateManyWithoutMaintenanceNestedInput.schema'

export const MaintenanceUncheckedUpdateWithoutAssignedToInputObjectSchema: z.ZodType<Prisma.MaintenanceUncheckedUpdateWithoutAssignedToInput, Prisma.MaintenanceUncheckedUpdateWithoutAssignedToInput> = z.object({
  id: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  scheduledAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  completedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  status: z.union([MaintenanceStatusSchema, z.lazy(() => EnumMaintenanceStatusFieldUpdateOperationsInputObjectSchema)]).optional(),
  notes: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  createdAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  updatedAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  equipmentId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  maintenanceTypeId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  files: z.lazy(() => FileUncheckedUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional(),
  protocols: z.lazy(() => MaintenanceProtocolUncheckedUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional(),
  auditLogs: z.lazy(() => MaintenanceAuditLogUncheckedUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceUncheckedUpdateWithoutAssignedToInputObjectZodSchema = z.object({
  id: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  scheduledAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  completedAt: z.union([z.date(), z.lazy(() => NullableDateTimeFieldUpdateOperationsInputObjectSchema)]).nullish(),
  status: z.union([MaintenanceStatusSchema, z.lazy(() => EnumMaintenanceStatusFieldUpdateOperationsInputObjectSchema)]).optional(),
  notes: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  createdAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  updatedAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  equipmentId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  maintenanceTypeId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  files: z.lazy(() => FileUncheckedUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional(),
  protocols: z.lazy(() => MaintenanceProtocolUncheckedUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional(),
  auditLogs: z.lazy(() => MaintenanceAuditLogUncheckedUpdateManyWithoutMaintenanceNestedInputObjectSchema).optional()
}).strict();
