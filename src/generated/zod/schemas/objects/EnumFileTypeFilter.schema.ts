import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileTypeSchema } from '../enums/FileType.schema';
import { NestedEnumFileTypeFilterObjectSchema } from './NestedEnumFileTypeFilter.schema'

export const EnumFileTypeFilterObjectSchema: z.ZodType<Prisma.EnumFileTypeFilter, Prisma.EnumFileTypeFilter> = z.object({
  equals: FileTypeSchema.optional(),
  in: FileTypeSchema.array().optional(),
  notIn: FileTypeSchema.array().optional(),
  not: z.union([FileTypeSchema, z.lazy(() => NestedEnumFileTypeFilterObjectSchema)]).optional()
}).strict();
export const EnumFileTypeFilterObjectZodSchema = z.object({
  equals: FileTypeSchema.optional(),
  in: FileTypeSchema.array().optional(),
  notIn: FileTypeSchema.array().optional(),
  not: z.union([FileTypeSchema, z.lazy(() => NestedEnumFileTypeFilterObjectSchema)]).optional()
}).strict();
