import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { DateTimeNullableFilterObjectSchema } from './DateTimeNullableFilter.schema';
import { EnumMaintenanceStatusFilterObjectSchema } from './EnumMaintenanceStatusFilter.schema';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema';
import { StringNullableFilterObjectSchema } from './StringNullableFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema'

export const MaintenanceScalarWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceScalarWhereInput, Prisma.MaintenanceScalarWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceScalarWhereInputObjectSchema), z.lazy(() => MaintenanceScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceScalarWhereInputObjectSchema), z.lazy(() => MaintenanceScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  scheduledAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  completedAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  status: z.union([z.lazy(() => EnumMaintenanceStatusFilterObjectSchema), MaintenanceStatusSchema]).optional(),
  notes: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  equipmentId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  maintenanceTypeId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  assignedToId: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish()
}).strict();
export const MaintenanceScalarWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceScalarWhereInputObjectSchema), z.lazy(() => MaintenanceScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceScalarWhereInputObjectSchema), z.lazy(() => MaintenanceScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  scheduledAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  completedAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  status: z.union([z.lazy(() => EnumMaintenanceStatusFilterObjectSchema), MaintenanceStatusSchema]).optional(),
  notes: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  equipmentId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  maintenanceTypeId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  assignedToId: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish()
}).strict();
