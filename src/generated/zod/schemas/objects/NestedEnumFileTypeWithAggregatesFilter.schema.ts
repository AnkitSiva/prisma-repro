import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { FileTypeSchema } from '../enums/FileType.schema';
import { NestedIntFilterObjectSchema } from './NestedIntFilter.schema';
import { NestedEnumFileTypeFilterObjectSchema } from './NestedEnumFileTypeFilter.schema'

export const NestedEnumFileTypeWithAggregatesFilterObjectSchema: z.ZodType<Prisma.NestedEnumFileTypeWithAggregatesFilter, Prisma.NestedEnumFileTypeWithAggregatesFilter> = z.object({
  equals: FileTypeSchema.optional(),
  in: FileTypeSchema.array().optional(),
  notIn: FileTypeSchema.array().optional(),
  not: z.union([FileTypeSchema, z.lazy(() => NestedEnumFileTypeWithAggregatesFilterObjectSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterObjectSchema).optional(),
  _min: z.lazy(() => NestedEnumFileTypeFilterObjectSchema).optional(),
  _max: z.lazy(() => NestedEnumFileTypeFilterObjectSchema).optional()
}).strict();
export const NestedEnumFileTypeWithAggregatesFilterObjectZodSchema = z.object({
  equals: FileTypeSchema.optional(),
  in: FileTypeSchema.array().optional(),
  notIn: FileTypeSchema.array().optional(),
  not: z.union([FileTypeSchema, z.lazy(() => NestedEnumFileTypeWithAggregatesFilterObjectSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterObjectSchema).optional(),
  _min: z.lazy(() => NestedEnumFileTypeFilterObjectSchema).optional(),
  _max: z.lazy(() => NestedEnumFileTypeFilterObjectSchema).optional()
}).strict();
