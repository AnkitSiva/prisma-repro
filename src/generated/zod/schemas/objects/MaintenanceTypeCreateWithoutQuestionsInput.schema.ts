import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { EquipmentCreateNestedOneWithoutMaintenanceTypesInputObjectSchema } from './EquipmentCreateNestedOneWithoutMaintenanceTypesInput.schema';
import { MaintenanceCreateNestedManyWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceCreateNestedManyWithoutMaintenanceTypeInput.schema'

export const MaintenanceTypeCreateWithoutQuestionsInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeCreateWithoutQuestionsInput, Prisma.MaintenanceTypeCreateWithoutQuestionsInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentCreateNestedOneWithoutMaintenanceTypesInputObjectSchema),
  maintenances: z.lazy(() => MaintenanceCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeCreateWithoutQuestionsInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentCreateNestedOneWithoutMaintenanceTypesInputObjectSchema),
  maintenances: z.lazy(() => MaintenanceCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional()
}).strict();
