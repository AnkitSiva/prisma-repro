import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { MaintenanceUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceUncheckedCreateNestedManyWithoutMaintenanceTypeInput.schema'

export const MaintenanceTypeUncheckedCreateWithoutQuestionsInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUncheckedCreateWithoutQuestionsInput, Prisma.MaintenanceTypeUncheckedCreateWithoutQuestionsInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipmentId: z.string(),
  maintenances: z.lazy(() => MaintenanceUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeUncheckedCreateWithoutQuestionsInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipmentId: z.string(),
  maintenances: z.lazy(() => MaintenanceUncheckedCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional()
}).strict();
