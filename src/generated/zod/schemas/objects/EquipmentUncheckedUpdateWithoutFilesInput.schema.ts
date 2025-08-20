import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { MaintenanceUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema } from './MaintenanceUncheckedUpdateManyWithoutEquipmentNestedInput.schema';
import { MaintenanceTypeUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema } from './MaintenanceTypeUncheckedUpdateManyWithoutEquipmentNestedInput.schema'

export const EquipmentUncheckedUpdateWithoutFilesInputObjectSchema: z.ZodType<Prisma.EquipmentUncheckedUpdateWithoutFilesInput, Prisma.EquipmentUncheckedUpdateWithoutFilesInput> = z.object({
  id: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  mainPhotoUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  createdAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  updatedAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  customerId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  maintenances: z.lazy(() => MaintenanceUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema).optional()
}).strict();
export const EquipmentUncheckedUpdateWithoutFilesInputObjectZodSchema = z.object({
  id: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  mainPhotoUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  createdAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  updatedAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  customerId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  maintenances: z.lazy(() => MaintenanceUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema).optional()
}).strict();
