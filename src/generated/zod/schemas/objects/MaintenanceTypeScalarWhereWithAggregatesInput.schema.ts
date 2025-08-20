import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringWithAggregatesFilterObjectSchema } from './StringWithAggregatesFilter.schema';
import { StringNullableWithAggregatesFilterObjectSchema } from './StringNullableWithAggregatesFilter.schema';
import { EnumIntervalTypeWithAggregatesFilterObjectSchema } from './EnumIntervalTypeWithAggregatesFilter.schema';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { IntWithAggregatesFilterObjectSchema } from './IntWithAggregatesFilter.schema'

export const MaintenanceTypeScalarWhereWithAggregatesInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeScalarWhereWithAggregatesInput, Prisma.MaintenanceTypeScalarWhereWithAggregatesInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceTypeScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceTypeScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceTypeScalarWhereWithAggregatesInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceTypeScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceTypeScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  name: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringNullableWithAggregatesFilterObjectSchema), z.string()]).nullish(),
  intervalType: z.union([z.lazy(() => EnumIntervalTypeWithAggregatesFilterObjectSchema), IntervalTypeSchema]).optional(),
  intervalValue: z.union([z.lazy(() => IntWithAggregatesFilterObjectSchema), z.number().int()]).optional(),
  equipmentId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional()
}).strict();
export const MaintenanceTypeScalarWhereWithAggregatesInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceTypeScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceTypeScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceTypeScalarWhereWithAggregatesInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceTypeScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceTypeScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  name: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringNullableWithAggregatesFilterObjectSchema), z.string()]).nullish(),
  intervalType: z.union([z.lazy(() => EnumIntervalTypeWithAggregatesFilterObjectSchema), IntervalTypeSchema]).optional(),
  intervalValue: z.union([z.lazy(() => IntWithAggregatesFilterObjectSchema), z.number().int()]).optional(),
  equipmentId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional()
}).strict();
