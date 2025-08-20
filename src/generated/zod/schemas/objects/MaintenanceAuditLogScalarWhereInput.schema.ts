import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { StringNullableFilterObjectSchema } from './StringNullableFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema'

export const MaintenanceAuditLogScalarWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogScalarWhereInput, Prisma.MaintenanceAuditLogScalarWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  action: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  oldValue: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  newValue: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  description: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  maintenanceId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  userId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
export const MaintenanceAuditLogScalarWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAuditLogScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  action: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  oldValue: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  newValue: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  description: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  maintenanceId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  userId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
