import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntervalTypeSchema } from '../enums/IntervalType.schema';
import { NestedEnumIntervalTypeWithAggregatesFilterObjectSchema } from './NestedEnumIntervalTypeWithAggregatesFilter.schema';
import { NestedIntFilterObjectSchema } from './NestedIntFilter.schema';
import { NestedEnumIntervalTypeFilterObjectSchema } from './NestedEnumIntervalTypeFilter.schema'

export const EnumIntervalTypeWithAggregatesFilterObjectSchema: z.ZodType<Prisma.EnumIntervalTypeWithAggregatesFilter, Prisma.EnumIntervalTypeWithAggregatesFilter> = z.object({
  equals: IntervalTypeSchema.optional(),
  in: IntervalTypeSchema.array().optional(),
  notIn: IntervalTypeSchema.array().optional(),
  not: z.union([IntervalTypeSchema, z.lazy(() => NestedEnumIntervalTypeWithAggregatesFilterObjectSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterObjectSchema).optional(),
  _min: z.lazy(() => NestedEnumIntervalTypeFilterObjectSchema).optional(),
  _max: z.lazy(() => NestedEnumIntervalTypeFilterObjectSchema).optional()
}).strict();
export const EnumIntervalTypeWithAggregatesFilterObjectZodSchema = z.object({
  equals: IntervalTypeSchema.optional(),
  in: IntervalTypeSchema.array().optional(),
  notIn: IntervalTypeSchema.array().optional(),
  not: z.union([IntervalTypeSchema, z.lazy(() => NestedEnumIntervalTypeWithAggregatesFilterObjectSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterObjectSchema).optional(),
  _min: z.lazy(() => NestedEnumIntervalTypeFilterObjectSchema).optional(),
  _max: z.lazy(() => NestedEnumIntervalTypeFilterObjectSchema).optional()
}).strict();
