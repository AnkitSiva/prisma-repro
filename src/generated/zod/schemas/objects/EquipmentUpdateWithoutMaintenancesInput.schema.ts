import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { CustomerUpdateOneRequiredWithoutEquipmentNestedInputObjectSchema } from './CustomerUpdateOneRequiredWithoutEquipmentNestedInput.schema';
import { FileUpdateManyWithoutEquipmentNestedInputObjectSchema } from './FileUpdateManyWithoutEquipmentNestedInput.schema';
import { MaintenanceTypeUpdateManyWithoutEquipmentNestedInputObjectSchema } from './MaintenanceTypeUpdateManyWithoutEquipmentNestedInput.schema'

export const EquipmentUpdateWithoutMaintenancesInputObjectSchema: z.ZodType<Prisma.EquipmentUpdateWithoutMaintenancesInput, Prisma.EquipmentUpdateWithoutMaintenancesInput> = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  mainPhotoUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  customer: z.lazy(() => CustomerUpdateOneRequiredWithoutEquipmentNestedInputObjectSchema).optional(),
  files: z.lazy(() => FileUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUpdateManyWithoutEquipmentNestedInputObjectSchema).optional()
}).strict();
export const EquipmentUpdateWithoutMaintenancesInputObjectZodSchema = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  mainPhotoUrl: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  customer: z.lazy(() => CustomerUpdateOneRequiredWithoutEquipmentNestedInputObjectSchema).optional(),
  files: z.lazy(() => FileUpdateManyWithoutEquipmentNestedInputObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeUpdateManyWithoutEquipmentNestedInputObjectSchema).optional()
}).strict();
