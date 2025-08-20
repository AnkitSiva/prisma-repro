import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { QuestionTypeSchema } from '../enums/QuestionType.schema'

export const NestedEnumQuestionTypeFilterObjectSchema: z.ZodType<Prisma.NestedEnumQuestionTypeFilter, Prisma.NestedEnumQuestionTypeFilter> = z.object({
  equals: QuestionTypeSchema.optional(),
  in: QuestionTypeSchema.array().optional(),
  notIn: QuestionTypeSchema.array().optional(),
  not: z.union([QuestionTypeSchema, z.lazy(() => NestedEnumQuestionTypeFilterObjectSchema)]).optional()
}).strict();
export const NestedEnumQuestionTypeFilterObjectZodSchema = z.object({
  equals: QuestionTypeSchema.optional(),
  in: QuestionTypeSchema.array().optional(),
  notIn: QuestionTypeSchema.array().optional(),
  not: z.union([QuestionTypeSchema, z.lazy(() => NestedEnumQuestionTypeFilterObjectSchema)]).optional()
}).strict();
