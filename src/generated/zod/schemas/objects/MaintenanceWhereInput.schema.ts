import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { DateTimeNullableFilterObjectSchema } from './DateTimeNullableFilter.schema';
import { EnumMaintenanceStatusFilterObjectSchema } from './EnumMaintenanceStatusFilter.schema';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema';
import { StringNullableFilterObjectSchema } from './StringNullableFilter.schema';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { EquipmentScalarRelationFilterObjectSchema } from './EquipmentScalarRelationFilter.schema';
import { EquipmentWhereInputObjectSchema } from './EquipmentWhereInput.schema';
import { MaintenanceTypeScalarRelationFilterObjectSchema } from './MaintenanceTypeScalarRelationFilter.schema';
import { MaintenanceTypeWhereInputObjectSchema } from './MaintenanceTypeWhereInput.schema';
import { UserNullableScalarRelationFilterObjectSchema } from './UserNullableScalarRelationFilter.schema';
import { UserWhereInputObjectSchema } from './UserWhereInput.schema';
import { FileListRelationFilterObjectSchema } from './FileListRelationFilter.schema';
import { MaintenanceProtocolListRelationFilterObjectSchema } from './MaintenanceProtocolListRelationFilter.schema';
import { MaintenanceAuditLogListRelationFilterObjectSchema } from './MaintenanceAuditLogListRelationFilter.schema'

export const MaintenanceWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceWhereInput, Prisma.MaintenanceWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceWhereInputObjectSchema), z.lazy(() => MaintenanceWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceWhereInputObjectSchema), z.lazy(() => MaintenanceWhereInputObjectSchema).array()]).optional(),
  scheduledAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  completedAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  status: z.union([z.lazy(() => EnumMaintenanceStatusFilterObjectSchema), MaintenanceStatusSchema]).optional(),
  notes: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  equipmentId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  maintenanceTypeId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  assignedToId: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  equipment: z.union([z.lazy(() => EquipmentScalarRelationFilterObjectSchema), z.lazy(() => EquipmentWhereInputObjectSchema)]).optional(),
  maintenanceType: z.union([z.lazy(() => MaintenanceTypeScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceTypeWhereInputObjectSchema)]).optional(),
  assignedTo: z.union([z.lazy(() => UserNullableScalarRelationFilterObjectSchema), z.lazy(() => UserWhereInputObjectSchema)]).nullish(),
  files: z.lazy(() => FileListRelationFilterObjectSchema).optional(),
  protocols: z.lazy(() => MaintenanceProtocolListRelationFilterObjectSchema).optional(),
  auditLogs: z.lazy(() => MaintenanceAuditLogListRelationFilterObjectSchema).optional()
}).strict();
export const MaintenanceWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceWhereInputObjectSchema), z.lazy(() => MaintenanceWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceWhereInputObjectSchema), z.lazy(() => MaintenanceWhereInputObjectSchema).array()]).optional(),
  scheduledAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  completedAt: z.union([z.lazy(() => DateTimeNullableFilterObjectSchema), z.date()]).nullish(),
  status: z.union([z.lazy(() => EnumMaintenanceStatusFilterObjectSchema), MaintenanceStatusSchema]).optional(),
  notes: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  equipmentId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  maintenanceTypeId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  assignedToId: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  equipment: z.union([z.lazy(() => EquipmentScalarRelationFilterObjectSchema), z.lazy(() => EquipmentWhereInputObjectSchema)]).optional(),
  maintenanceType: z.union([z.lazy(() => MaintenanceTypeScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceTypeWhereInputObjectSchema)]).optional(),
  assignedTo: z.union([z.lazy(() => UserNullableScalarRelationFilterObjectSchema), z.lazy(() => UserWhereInputObjectSchema)]).nullish(),
  files: z.lazy(() => FileListRelationFilterObjectSchema).optional(),
  protocols: z.lazy(() => MaintenanceProtocolListRelationFilterObjectSchema).optional(),
  auditLogs: z.lazy(() => MaintenanceAuditLogListRelationFilterObjectSchema).optional()
}).strict();
