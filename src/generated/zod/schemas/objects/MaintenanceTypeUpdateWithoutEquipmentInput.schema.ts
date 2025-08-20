import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { EnumIntervalTypeFieldUpdateOperationsInputObjectSchema } from './EnumIntervalTypeFieldUpdateOperationsInput.schema';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { MaintenanceQuestionUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema } from './MaintenanceQuestionUpdateManyWithoutMaintenanceTypeNestedInput.schema';
import { MaintenanceUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema } from './MaintenanceUpdateManyWithoutMaintenanceTypeNestedInput.schema'

export const MaintenanceTypeUpdateWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUpdateWithoutEquipmentInput, Prisma.MaintenanceTypeUpdateWithoutEquipmentInput> = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  intervalType: z.union([IntervalTypeSchema, z.lazy(() => EnumIntervalTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  intervalValue: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  questions: z.lazy(() => MaintenanceQuestionUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeUpdateWithoutEquipmentInputObjectZodSchema = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  intervalType: z.union([IntervalTypeSchema, z.lazy(() => EnumIntervalTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  intervalValue: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  questions: z.lazy(() => MaintenanceQuestionUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional()
}).strict();
