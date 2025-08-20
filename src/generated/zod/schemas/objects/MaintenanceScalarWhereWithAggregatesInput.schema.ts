import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { DateTimeNullableWithAggregatesFilterObjectSchema } from './DateTimeNullableWithAggregatesFilter.schema';
import { EnumMaintenanceStatusWithAggregatesFilterObjectSchema } from './EnumMaintenanceStatusWithAggregatesFilter.schema';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema';
import { StringNullableWithAggregatesFilterObjectSchema } from './StringNullableWithAggregatesFilter.schema';
import { StringWithAggregatesFilterObjectSchema } from './StringWithAggregatesFilter.schema'

export const MaintenanceScalarWhereWithAggregatesInputObjectSchema: z.ZodType<Prisma.MaintenanceScalarWhereWithAggregatesInput, Prisma.MaintenanceScalarWhereWithAggregatesInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceScalarWhereWithAggregatesInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  scheduledAt: z.union([z.lazy(() => DateTimeNullableWithAggregatesFilterObjectSchema), z.date()]).nullish(),
  completedAt: z.union([z.lazy(() => DateTimeNullableWithAggregatesFilterObjectSchema), z.date()]).nullish(),
  status: z.union([z.lazy(() => EnumMaintenanceStatusWithAggregatesFilterObjectSchema), MaintenanceStatusSchema]).optional(),
  notes: z.union([z.lazy(() => StringNullableWithAggregatesFilterObjectSchema), z.string()]).nullish(),
  equipmentId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  maintenanceTypeId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  assignedToId: z.union([z.lazy(() => StringNullableWithAggregatesFilterObjectSchema), z.string()]).nullish()
}).strict();
export const MaintenanceScalarWhereWithAggregatesInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceScalarWhereWithAggregatesInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  scheduledAt: z.union([z.lazy(() => DateTimeNullableWithAggregatesFilterObjectSchema), z.date()]).nullish(),
  completedAt: z.union([z.lazy(() => DateTimeNullableWithAggregatesFilterObjectSchema), z.date()]).nullish(),
  status: z.union([z.lazy(() => EnumMaintenanceStatusWithAggregatesFilterObjectSchema), MaintenanceStatusSchema]).optional(),
  notes: z.union([z.lazy(() => StringNullableWithAggregatesFilterObjectSchema), z.string()]).nullish(),
  equipmentId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  maintenanceTypeId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  assignedToId: z.union([z.lazy(() => StringNullableWithAggregatesFilterObjectSchema), z.string()]).nullish()
}).strict();
