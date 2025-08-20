import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { StringNullableFilterObjectSchema } from './StringNullableFilter.schema';
import { EnumIntervalTypeFilterObjectSchema } from './EnumIntervalTypeFilter.schema';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema'

export const MaintenanceTypeScalarWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeScalarWhereInput, Prisma.MaintenanceTypeScalarWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema), z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema), z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  intervalType: z.union([z.lazy(() => EnumIntervalTypeFilterObjectSchema), IntervalTypeSchema]).optional(),
  intervalValue: z.union([z.lazy(() => IntFilterObjectSchema), z.number().int()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  equipmentId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
export const MaintenanceTypeScalarWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema), z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema), z.lazy(() => MaintenanceTypeScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  intervalType: z.union([z.lazy(() => EnumIntervalTypeFilterObjectSchema), IntervalTypeSchema]).optional(),
  intervalValue: z.union([z.lazy(() => IntFilterObjectSchema), z.number().int()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  equipmentId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
