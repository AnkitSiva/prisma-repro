import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { EnumIntervalTypeFieldUpdateOperationsInputObjectSchema } from './EnumIntervalTypeFieldUpdateOperationsInput.schema';
import { IntFieldUpdateOperationsInputObjectSchema } from './IntFieldUpdateOperationsInput.schema';
import { MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema } from './MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeNestedInput.schema';
import { MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema } from './MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeNestedInput.schema'

export const MaintenanceTypeUncheckedUpdateInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUncheckedUpdateInput, Prisma.MaintenanceTypeUncheckedUpdateInput> = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  intervalType: z.union([IntervalTypeSchema, z.lazy(() => EnumIntervalTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  intervalValue: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  equipmentId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  questions: z.lazy(() => MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeUncheckedUpdateInputObjectZodSchema = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  description: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  intervalType: z.union([IntervalTypeSchema, z.lazy(() => EnumIntervalTypeFieldUpdateOperationsInputObjectSchema)]).optional(),
  intervalValue: z.union([z.number().int(), z.lazy(() => IntFieldUpdateOperationsInputObjectSchema)]).optional(),
  equipmentId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  questions: z.lazy(() => MaintenanceQuestionUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUncheckedUpdateManyWithoutMaintenanceTypeNestedInputObjectSchema).optional()
}).strict();
