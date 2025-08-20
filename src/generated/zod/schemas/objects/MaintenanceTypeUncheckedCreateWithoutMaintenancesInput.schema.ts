import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { MaintenanceQuestionUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionUncheckedCreateNestedManyWithoutMaintenanceTypeInput.schema'

export const MaintenanceTypeUncheckedCreateWithoutMaintenancesInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUncheckedCreateWithoutMaintenancesInput, Prisma.MaintenanceTypeUncheckedCreateWithoutMaintenancesInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipmentId: z.string(),
  questions: z.lazy(() => MaintenanceQuestionUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeUncheckedCreateWithoutMaintenancesInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipmentId: z.string(),
  questions: z.lazy(() => MaintenanceQuestionUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional()
}).strict();
