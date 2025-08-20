import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { EnumIntervalTypeFieldUpdateOperationsInputObjectSchema } from './EnumIntervalTypeFieldUpdateOperationsInput.schema';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { EquipmentUpdateOneRequiredWithoutMaintenanceTypesNestedInputObjectSchema } from './EquipmentUpdateOneRequiredWithoutMaintenanceTypesNestedInput.schema';
import { MaintenanceQuestionUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema } from './MaintenanceQuestionUpdateManyWithoutMaintenanceTypeNestedInput.schema'

export const MaintenanceTypeUpdateWithoutMaintenancesInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUpdateWithoutMaintenancesInput, Prisma.MaintenanceTypeUpdateWithoutMaintenancesInput> = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  intervalType: z.union([IntervalTypeSchema, z.lazy(() => EnumIntervalTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  intervalValue: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  equipment: z.lazy(() => EquipmentUpdateOneRequiredWithoutMaintenanceTypesNestedInputObjectSchema).optional(),
  questions: z.lazy(() => MaintenanceQuestionUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeUpdateWithoutMaintenancesInputObjectZodSchema = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  intervalType: z.union([IntervalTypeSchema, z.lazy(() => EnumIntervalTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  intervalValue: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  equipment: z.lazy(() => EquipmentUpdateOneRequiredWithoutMaintenanceTypesNestedInputObjectSchema).optional(),
  questions: z.lazy(() => MaintenanceQuestionUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional()
}).strict();
