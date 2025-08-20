import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { FileUpdateManyWithoutEquipmentNestedInputObjectSchema } from './FileUpdateManyWithoutEquipmentNestedInput.schema';
import { MaintenanceUpdateManyWithoutEquipmentNestedInputObjectSchema } from './MaintenanceUpdateManyWithoutEquipmentNestedInput.schema';
import { MaintenanceTypeUpdateManyWithoutEquipmentNestedInputObjectSchema } from './MaintenanceTypeUpdateManyWithoutEquipmentNestedInput.schema'

export const EquipmentUpdateWithoutCustomerInputObjectSchema: z.ZodType<Prisma.EquipmentUpdateWithoutCustomerInput, Prisma.EquipmentUpdateWithoutCustomerInput> = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  mainPhotoUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  files: z.lazy(() => FileUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUpdateManyWithoutEquipmentNestedInputObjectSchema).optional()
}).strict();
export const EquipmentUpdateWithoutCustomerInputObjectZodSchema = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  mainPhotoUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  files: z.lazy(() => FileUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUpdateManyWithoutEquipmentNestedInputObjectSchema).optional()
}).strict();
