import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { EquipmentCreateNestedOneWithoutMaintenanceTypesInputObjectSchema } from './EquipmentCreateNestedOneWithoutMaintenanceTypesInput.schema';
import { MaintenanceQuestionCreateNestedManyWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionCreateNestedManyWithoutMaintenanceTypeInput.schema'

export const MaintenanceTypeCreateWithoutMaintenancesInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeCreateWithoutMaintenancesInput, Prisma.MaintenanceTypeCreateWithoutMaintenancesInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentCreateNestedOneWithoutMaintenanceTypesInputObjectSchema),
  questions: z.lazy(() => MaintenanceQuestionCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeCreateWithoutMaintenancesInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentCreateNestedOneWithoutMaintenanceTypesInputObjectSchema),
  questions: z.lazy(() => MaintenanceQuestionCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional()
}).strict();
