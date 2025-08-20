import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { StringNullableFilterObjectSchema } from './StringNullableFilter.schema';
import { MaintenanceScalarRelationFilterObjectSchema } from './MaintenanceScalarRelationFilter.schema';
import { MaintenanceWhereInputObjectSchema } from './MaintenanceWhereInput.schema';
import { UserScalarRelationFilterObjectSchema } from './UserScalarRelationFilter.schema';
import { UserWhereInputObjectSchema } from './UserWhereInput.schema'

export const MaintenanceAuditLogWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogWhereInput, Prisma.MaintenanceAuditLogWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema).array()]).optional(),
  action: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  oldValue: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  newValue: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  description: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  maintenanceId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  userId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  maintenance: z.union([z.lazy(() => MaintenanceScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceWhereInputObjectSchema)]).optional(),
  user: z.union([z.lazy(() => UserScalarRelationFilterObjectSchema), z.lazy(() => UserWhereInputObjectSchema)]).optional()
}).strict();
export const MaintenanceAuditLogWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema), z.lazy(() => MaintenanceAuditLogWhereInputObjectSchema).array()]).optional(),
  action: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  oldValue: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  newValue: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  description: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  maintenanceId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  userId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  maintenance: z.union([z.lazy(() => MaintenanceScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceWhereInputObjectSchema)]).optional(),
  user: z.union([z.lazy(() => UserScalarRelationFilterObjectSchema), z.lazy(() => UserWhereInputObjectSchema)]).optional()
}).strict();
