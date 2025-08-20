import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { EquipmentCreateNestedOneWithoutMaintenanceTypesInputObjectSchema } from './EquipmentCreateNestedOneWithoutMaintenanceTypesInput.schema';
import { MaintenanceQuestionCreateNestedManyWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionCreateNestedManyWithoutMaintenanceTypeInput.schema';
import { MaintenanceCreateNestedManyWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceCreateNestedManyWithoutMaintenanceTypeInput.schema'

export const MaintenanceTypeCreateInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeCreateInput, Prisma.MaintenanceTypeCreateInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentCreateNestedOneWithoutMaintenanceTypesInputObjectSchema),
  questions: z.lazy(() => MaintenanceQuestionCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentCreateNestedOneWithoutMaintenanceTypesInputObjectSchema),
  questions: z.lazy(() => MaintenanceQuestionCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceCreateNestedManyWithoutMaintenanceTypeInputObjectSchema).optional()
}).strict();
