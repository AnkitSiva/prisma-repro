import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { StringNullableFilterObjectSchema } from './StringNullableFilter.schema';
import { CustomerScalarRelationFilterObjectSchema } from './CustomerScalarRelationFilter.schema';
import { CustomerWhereInputObjectSchema } from './CustomerWhereInput.schema';
import { FileListRelationFilterObjectSchema } from './FileListRelationFilter.schema';
import { MaintenanceListRelationFilterObjectSchema } from './MaintenanceListRelationFilter.schema';
import { MaintenanceTypeListRelationFilterObjectSchema } from './MaintenanceTypeListRelationFilter.schema'

export const EquipmentWhereInputObjectSchema: z.ZodType<Prisma.EquipmentWhereInput, Prisma.EquipmentWhereInput> = z.object({
  AND: z.union([z.lazy(() => EquipmentWhereInputObjectSchema), z.lazy(() => EquipmentWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => EquipmentWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => EquipmentWhereInputObjectSchema), z.lazy(() => EquipmentWhereInputObjectSchema).array()]).optional(),
  name: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  mainPhotoUrl: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  customerId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  customer: z.union([z.lazy(() => CustomerScalarRelationFilterObjectSchema), z.lazy(() => CustomerWhereInputObjectSchema)]).optional(),
  files: z.lazy(() => FileListRelationFilterObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceListRelationFilterObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeListRelationFilterObjectSchema).optional()
}).strict();
export const EquipmentWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => EquipmentWhereInputObjectSchema), z.lazy(() => EquipmentWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => EquipmentWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => EquipmentWhereInputObjectSchema), z.lazy(() => EquipmentWhereInputObjectSchema).array()]).optional(),
  name: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  description: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  mainPhotoUrl: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  customerId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  customer: z.union([z.lazy(() => CustomerScalarRelationFilterObjectSchema), z.lazy(() => CustomerWhereInputObjectSchema)]).optional(),
  files: z.lazy(() => FileListRelationFilterObjectSchema).optional(),
  maintenances: z.lazy(() => MaintenanceListRelationFilterObjectSchema).optional(),
  maintenanceTypes: z.lazy(() => MaintenanceTypeListRelationFilterObjectSchema).optional()
}).strict();
