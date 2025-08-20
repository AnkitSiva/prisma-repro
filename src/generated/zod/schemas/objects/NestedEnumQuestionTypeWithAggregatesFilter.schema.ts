import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { NestedIntFilterObjectSchema } from './NestedIntFilter.schema';
import { NestedEnumQuestionTypeFilterObjectSchema } from './NestedEnumQuestionTypeFilter.schema'

export const NestedEnumQuestionTypeWithAggregatesFilterObjectSchema: z.ZodType<Prisma.NestedEnumQuestionTypeWithAggregatesFilter, Prisma.NestedEnumQuestionTypeWithAggregatesFilter> = z.object({
  equals: QuestionTypeSchema.optional(),
  in: QuestionTypeSchema.array().optional(),
  notIn: QuestionTypeSchema.array().optional(),
  not: z.union([QuestionTypeSchema, z.lazy(() => NestedEnumQuestionTypeWithAggregatesFilterObjectSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterObjectSchema).optional(),
  _min: z.lazy(() => NestedEnumQuestionTypeFilterObjectSchema).optional(),
  _max: z.lazy(() => NestedEnumQuestionTypeFilterObjectSchema).optional()
}).strict();
export const NestedEnumQuestionTypeWithAggregatesFilterObjectZodSchema = z.object({
  equals: QuestionTypeSchema.optional(),
  in: QuestionTypeSchema.array().optional(),
  notIn: QuestionTypeSchema.array().optional(),
  not: z.union([QuestionTypeSchema, z.lazy(() => NestedEnumQuestionTypeWithAggregatesFilterObjectSchema)]).optional(),
  _count: z.lazy(() => NestedIntFilterObjectSchema).optional(),
  _min: z.lazy(() => NestedEnumQuestionTypeFilterObjectSchema).optional(),
  _max: z.lazy(() => NestedEnumQuestionTypeFilterObjectSchema).optional()
}).strict();
