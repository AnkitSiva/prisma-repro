import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { CustomerUpdateOneRequiredWithoutEquipmentNestedInputObjectSchema } from './CustomerUpdateOneRequiredWithoutEquipmentNestedInput.schema';
import { FileUpdateManyWithoutEquipmentNestedInputObjectSchema } from './FileUpdateManyWithoutEquipmentNestedInput.schema';
import { MaintenanceUpdateManyWithoutEquipmentNestedInputObjectSchema } from './MaintenanceUpdateManyWithoutEquipmentNestedInput.schema'

export const EquipmentUpdateWithoutMaintenanceTypesInputObjectSchema: z.ZodType<Prisma.EquipmentUpdateWithoutMaintenanceTypesInput, Prisma.EquipmentUpdateWithoutMaintenanceTypesInput> = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  mainPhotoUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  customer: z.lazy(() => CustomerUpdateOneRequiredWithoutEquipmentNestedInputObjectSchema).optional(),
  files: z.lazy(() => FileUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUpdateManyWithoutEquipmentNestedInputObjectSchema).optional()
}).strict();
export const EquipmentUpdateWithoutMaintenanceTypesInputObjectZodSchema = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  mainPhotoUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  customer: z.lazy(() => CustomerUpdateOneRequiredWithoutEquipmentNestedInputObjectSchema).optional(),
  files: z.lazy(() => FileUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUpdateManyWithoutEquipmentNestedInputObjectSchema).optional()
}).strict();
