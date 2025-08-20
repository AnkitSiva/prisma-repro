import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileTypeSchema } from '../enums/FileType.schema'

export const NestedEnumFileTypeFilterObjectSchema: z.ZodType<Prisma.NestedEnumFileTypeFilter, Prisma.NestedEnumFileTypeFilter> = z.object({
  equals: FileTypeSchema.optional(),
  in: FileTypeSchema.array().optional(),
  notIn: FileTypeSchema.array().optional(),
  not: z.union([FileTypeSchema, z.lazy(() => NestedEnumFileTypeFilterObjectSchema)]).optional()
}).strict();
export const NestedEnumFileTypeFilterObjectZodSchema = z.object({
  equals: FileTypeSchema.optional(),
  in: FileTypeSchema.array().optional(),
  notIn: FileTypeSchema.array().optional(),
  not: z.union([FileTypeSchema, z.lazy(() => NestedEnumFileTypeFilterObjectSchema)]).optional()
}).strict();
