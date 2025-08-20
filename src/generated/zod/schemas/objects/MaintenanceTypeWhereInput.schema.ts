import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { StringNullableFilterObjectSchema } from './StringNullableFilter.schema';
import { EnumIntervalTypeFilterObjectSchema } from './EnumIntervalTypeFilter.schema';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { EquipmentScalarRelationFilterObjectSchema } from './EquipmentScalarRelationFilter.schema';
import { EquipmentWhereInputObjectSchema } from './EquipmentWhereInput.schema';
import { MaintenanceQuestionListRelationFilterObjectSchema } from './MaintenanceQuestionListRelationFilter.schema';
import { MaintenanceListRelationFilterObjectSchema } from './MaintenanceListRelationFilter.schema'

export const MaintenanceTypeWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeWhereInput, Prisma.MaintenanceTypeWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceTypeWhereInputObjectSchema), z.lazy(() => MaintenanceTypeWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceTypeWhereInputObjectSchema), z.lazy(() => MaintenanceTypeWhereInputObjectSchema).array()]).optional(),
  name: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  intervalType: z.union([z.lazy(() => EnumIntervalTypeFilterObjectSchema), IntervalTypeSchema]).optional(),
  intervalValue: z.union([z.lazy(() => IntFilterObjectSchema), z.number().int()]).optional(),
  equipmentId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  equipment: z.union([z.lazy(() => EquipmentScalarRelationFilterObjectSchema), z.lazy(() => EquipmentWhereInputObjectSchema)]).optional(),
  questions: z.lazy(() => MaintenanceQuestionListRelationFilterObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceListRelationFilterObjectSchema).optional()
}).strict();
export const MaintenanceTypeWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceTypeWhereInputObjectSchema), z.lazy(() => MaintenanceTypeWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceTypeWhereInputObjectSchema), z.lazy(() => MaintenanceTypeWhereInputObjectSchema).array()]).optional(),
  name: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  intervalType: z.union([z.lazy(() => EnumIntervalTypeFilterObjectSchema), IntervalTypeSchema]).optional(),
  intervalValue: z.union([z.lazy(() => IntFilterObjectSchema), z.number().int()]).optional(),
  equipmentId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  equipment: z.union([z.lazy(() => EquipmentScalarRelationFilterObjectSchema), z.lazy(() => EquipmentWhereInputObjectSchema)]).optional(),
  questions: z.lazy(() => MaintenanceQuestionListRelationFilterObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceListRelationFilterObjectSchema).optional()
}).strict();
