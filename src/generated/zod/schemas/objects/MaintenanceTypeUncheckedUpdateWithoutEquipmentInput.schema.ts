import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { EnumIntervalTypeFieldUpdateOperationsInputObjectSchema } from './EnumIntervalTypeFieldUpdateOperationsInput.schema';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema } from './MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeNestedInput.schema';
import { MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema } from './MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeNestedInput.schema'

export const MaintenanceTypeUncheckedUpdateWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUncheckedUpdateWithoutEquipmentInput, Prisma.MaintenanceTypeUncheckedUpdateWithoutEquipmentInput> = z.object({
  id: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  intervalType: z.union([IntervalTypeSchema, z.lazy(() => EnumIntervalTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  intervalValue: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  createdAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  updatedAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  questions: z.lazy(() => MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeUncheckedUpdateWithoutEquipmentInputObjectZodSchema = z.object({
  id: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  intervalType: z.union([IntervalTypeSchema, z.lazy(() => EnumIntervalTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  intervalValue: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  createdAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  updatedAt: z.union([z.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  questions: z.lazy(() => MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional()
}).strict();
