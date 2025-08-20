import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { EnumFileTypeFilterObjectSchema } from './EnumFileTypeFilter.schema';
import { FileTypeSchema } from '../enums/FileType.schema';
import { IntNullableFilterObjectSchema } from './IntNullableFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema';
import { StringNullableFilterObjectSchema } from './StringNullableFilter.schema'

export const FileScalarWhereInputObjectSchema: z.ZodType<Prisma.FileScalarWhereInput, Prisma.FileScalarWhereInput> = z.object({
  AND: z.union([z.lazy(() => FileScalarWhereInputObjectSchema), z.lazy(() => FileScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => FileScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => FileScalarWhereInputObjectSchema), z.lazy(() => FileScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  filename: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  originalName: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  url: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  type: z.union([z.lazy(() => EnumFileTypeFilterObjectSchema), FileTypeSchema]).optional(),
  size: z.union([z.lazy(() => IntNullableFilterObjectSchema), z.number().int()]).nullish(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  equipmentId: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  maintenanceId: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish()
}).strict();
export const FileScalarWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => FileScalarWhereInputObjectSchema), z.lazy(() => FileScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => FileScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => FileScalarWhereInputObjectSchema), z.lazy(() => FileScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  filename: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  originalName: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  url: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  type: z.union([z.lazy(() => EnumFileTypeFilterObjectSchema), FileTypeSchema]).optional(),
  size: z.union([z.lazy(() => IntNullableFilterObjectSchema), z.number().int()]).nullish(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  equipmentId: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish(),
  maintenanceId: z.union([z.lazy(() => StringNullableFilterObjectSchema), z.string()]).nullish()
}).strict();
