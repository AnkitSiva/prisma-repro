import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { NestedEnumIntervalTypeFilterObjectSchema } from './NestedEnumIntervalTypeFilter.schema'

export const EnumIntervalTypeFilterObjectSchema: z.ZodType<Prisma.EnumIntervalTypeFilter, Prisma.EnumIntervalTypeFilter> = z.object({
  equals: IntervalTypeSchema.optional(),
  in: IntervalTypeSchema.array().optional(),
  notIn: IntervalTypeSchema.array().optional(),
  not: z.union([IntervalTypeSchema, z.lazy(() => NestedEnumIntervalTypeFilterObjectSchema)]).optional()
}).strict();
export const EnumIntervalTypeFilterObjectZodSchema = z.object({
  equals: IntervalTypeSchema.optional(),
  in: IntervalTypeSchema.array().optional(),
  notIn: IntervalTypeSchema.array().optional(),
  not: z.union([IntervalTypeSchema, z.lazy(() => NestedEnumIntervalTypeFilterObjectSchema)]).optional()
}).strict();
