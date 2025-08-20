import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { FileUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema } from './FileUncheckedUpdateManyWithoutEquipmentNestedInput.schema';
import { MaintenanceUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema } from './MaintenanceUncheckedUpdateManyWithoutEquipmentNestedInput.schema';
import { MaintenanceTypeUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema } from './MaintenanceTypeUncheckedUpdateManyWithoutEquipmentNestedInput.schema'

export const EquipmentUncheckedUpdateInputObjectSchema: z.ZodType<Prisma.EquipmentUncheckedUpdateInput, Prisma.EquipmentUncheckedUpdateInput> = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  mainPhotoUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  customerId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  files: z.lazy(() => FileUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema).optional()
}).strict();
export const EquipmentUncheckedUpdateInputObjectZodSchema = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  mainPhotoUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  customerId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  files: z.lazy(() => FileUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUncheckedUpdateManyWithoutEquipmentNestedInputObjectSchema).optional()
}).strict();
