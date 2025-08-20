import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { EnumIntervalTypeFieldUpdateOperationsInputObjectSchema } from './EnumIntervalTypeFieldUpdateOperationsInput.schema';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { EquipmentUpdateOneRequiredWithoutMaintenanceTypesNestedInputObjectSchema } from './EquipmentUpdateOneRequiredWithoutMaintenanceTypesNestedInput.schema';
import { MaintenanceQuestionUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema } from './MaintenanceQuestionUpdateManyWithoutMaintenanceTypeNestedInput.schema';
import { MaintenanceUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema } from './MaintenanceUpdateManyWithoutMaintenanceTypeNestedInput.schema'

export const MaintenanceTypeUpdateInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUpdateInput, Prisma.MaintenanceTypeUpdateInput> = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  intervalType: z.union([IntervalTypeSchema, z.lazy(() => EnumIntervalTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  intervalValue: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  equipment: z.lazy(() => EquipmentUpdateOneRequiredWithoutMaintenanceTypesNestedInputObjectSchema).optional(),
  questions: z.lazy(() => MaintenanceQuestionUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeUpdateInputObjectZodSchema = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  intervalType: z.union([IntervalTypeSchema, z.lazy(() => EnumIntervalTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  intervalValue: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  equipment: z.lazy(() => EquipmentUpdateOneRequiredWithoutMaintenanceTypesNestedInputObjectSchema).optional(),
  questions: z.lazy(() => MaintenanceQuestionUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional()
}).strict();
