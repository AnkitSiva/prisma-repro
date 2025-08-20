import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { MaintenanceQuestionCreateNestedManyWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionCreateNestedManyWithoutMaintenanceTypeInput.schema';
import { MaintenanceCreateNestedManyWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceCreateNestedManyWithoutMaintenanceTypeInput.schema'

export const MaintenanceTypeCreateWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeCreateWithoutEquipmentInput, Prisma.MaintenanceTypeCreateWithoutEquipmentInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  questions: z.lazy(() => MaintenanceQuestionCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeCreateWithoutEquipmentInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  questions: z.lazy(() => MaintenanceQuestionCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional()
}).strict();
