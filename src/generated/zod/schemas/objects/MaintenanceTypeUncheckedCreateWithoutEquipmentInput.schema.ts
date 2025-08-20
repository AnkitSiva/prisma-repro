import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { MaintenanceQuestionUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionUncheckedCreateNestedManyWithoutMaintenanceTypeInput.schema';
import { MaintenanceUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceUncheckedCreateNestedManyWithoutMaintenanceTypeInput.schema'

export const MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUncheckedCreateWithoutEquipmentInput, Prisma.MaintenanceTypeUncheckedCreateWithoutEquipmentInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  questions: z.lazy(() => MaintenanceQuestionUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  questions: z.lazy(() => MaintenanceQuestionUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional()
}).strict();
