import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { NestedEnumQuestionTypeFilterObjectSchema } from './NestedEnumQuestionTypeFilter.schema'

export const EnumQuestionTypeFilterObjectSchema: z.ZodType<Prisma.EnumQuestionTypeFilter, Prisma.EnumQuestionTypeFilter> = z.object({
  equals: QuestionTypeSchema.optional(),
  in: QuestionTypeSchema.array().optional(),
  notIn: QuestionTypeSchema.array().optional(),
  not: z.union([QuestionTypeSchema, z.lazy(() => NestedEnumQuestionTypeFilterObjectSchema)]).optional()
}).strict();
export const EnumQuestionTypeFilterObjectZodSchema = z.object({
  equals: QuestionTypeSchema.optional(),
  in: QuestionTypeSchema.array().optional(),
  notIn: QuestionTypeSchema.array().optional(),
  not: z.union([QuestionTypeSchema, z.lazy(() => NestedEnumQuestionTypeFilterObjectSchema)]).optional()
}).strict();
