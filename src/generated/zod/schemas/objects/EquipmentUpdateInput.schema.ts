import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { CustomerUpdateOneRequiredWithoutEquipmentNestedInputObjectSchema } from './CustomerUpdateOneRequiredWithoutEquipmentNestedInput.schema';
import { FileUpdateManyWithoutEquipmentNestedInputObjectSchema } from './FileUpdateManyWithoutEquipmentNestedInput.schema';
import { MaintenanceUpdateManyWithoutEquipmentNestedInputObjectSchema } from './MaintenanceUpdateManyWithoutEquipmentNestedInput.schema';
import { MaintenanceTypeUpdateManyWithoutEquipmentNestedInputObjectSchema } from './MaintenanceTypeUpdateManyWithoutEquipmentNestedInput.schema'

export const EquipmentUpdateInputObjectSchema: z.ZodType<Prisma.EquipmentUpdateInput, Prisma.EquipmentUpdateInput> = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  mainPhotoUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  customer: z.lazy(() => CustomerUpdateOneRequiredWithoutEquipmentNestedInputObjectSchema).optional(),
  files: z.lazy(() => FileUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUpdateManyWithoutEquipmentNestedInputObjectSchema).optional()
}).strict();
export const EquipmentUpdateInputObjectZodSchema = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  mainPhotoUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  customer: z.lazy(() => CustomerUpdateOneRequiredWithoutEquipmentNestedInputObjectSchema).optional(),
  files: z.lazy(() => FileUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUpdateManyWithoutEquipmentNestedInputObjectSchema).optional()
}).strict();
