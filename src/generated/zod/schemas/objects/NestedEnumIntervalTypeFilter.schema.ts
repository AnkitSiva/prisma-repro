import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntervalTypeSchema } from '../enums/IntervalType.schema'

export const NestedEnumIntervalTypeFilterObjectSchema: z.ZodType<Prisma.NestedEnumIntervalTypeFilter, Prisma.NestedEnumIntervalTypeFilter> = z.object({
  equals: IntervalTypeSchema.optional(),
  in: IntervalTypeSchema.array().optional(),
  notIn: IntervalTypeSchema.array().optional(),
  not: z.union([IntervalTypeSchema, z.lazy(() => NestedEnumIntervalTypeFilterObjectSchema)]).optional()
}).strict();
export const NestedEnumIntervalTypeFilterObjectZodSchema = z.object({
  equals: IntervalTypeSchema.optional(),
  in: IntervalTypeSchema.array().optional(),
  notIn: IntervalTypeSchema.array().optional(),
  not: z.union([IntervalTypeSchema, z.lazy(() => NestedEnumIntervalTypeFilterObjectSchema)]).optional()
}).strict();
