import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { EnumFileTypeFilterObjectSchema } from './EnumFileTypeFilter.schema';
import { FileTypeSchema } from '../enums/FileType.schema';
import { IntNullableFilterObjectSchema } from './IntNullableFilter.schema';
import { StringNullableFilterObjectSchema } from './StringNullableFilter.schema';
import { EquipmentNullableScalarRelationFilterObjectSchema } from './EquipmentNullableScalarRelationFilter.schema';
import { EquipmentWhereInputObjectSchema } from './EquipmentWhereInput.schema';
import { MaintenanceNullableScalarRelationFilterObjectSchema } from './MaintenanceNullableScalarRelationFilter.schema';
import { MaintenanceWhereInputObjectSchema } from './MaintenanceWhereInput.schema'

export const FileWhereInputObjectSchema: z.ZodType<Prisma.FileWhereInput, Prisma.FileWhereInput> = z.object({
  AND: z.union([z.lazy(() => FileWhereInputObjectSchema), z.lazy(() => FileWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => FileWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => FileWhereInputObjectSchema), z.lazy(() => FileWhereInputObjectSchema).array()]).optional(),
  filename: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  originalName: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  url: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  type: z.union([z.lazy(() => EnumFileTypeFilterObjectSchema), FileTypeSchema]).optional(),
  size: z.union([z.lazy(() => IntNullableFilterObjectSchema), z.number().int()]).nullish(),
  equipmentId: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  maintenanceId: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  equipment: z.union([z.lazy(() => EquipmentNullableScalarRelationFilterObjectSchema), z.lazy(() => EquipmentWhereInputObjectSchema)]).nullish(),
  maintenance: z.union([z.lazy(() => MaintenanceNullableScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceWhereInputObjectSchema)]).nullish()
}).strict();
export const FileWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => FileWhereInputObjectSchema), z.lazy(() => FileWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => FileWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => FileWhereInputObjectSchema), z.lazy(() => FileWhereInputObjectSchema).array()]).optional(),
  filename: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  originalName: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  url: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  type: z.union([z.lazy(() => EnumFileTypeFilterObjectSchema), FileTypeSchema]).optional(),
  size: z.union([z.lazy(() => IntNullableFilterObjectSchema), z.number().int()]).nullish(),
  equipmentId: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  maintenanceId: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  equipment: z.union([z.lazy(() => EquipmentNullableScalarRelationFilterObjectSchema), z.lazy(() => EquipmentWhereInputObjectSchema)]).nullish(),
  maintenance: z.union([z.lazy(() => MaintenanceNullableScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceWhereInputObjectSchema)]).nullish()
}).strict();
