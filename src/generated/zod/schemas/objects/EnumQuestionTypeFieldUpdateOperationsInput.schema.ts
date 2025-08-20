import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { QuestionTypeSchema } from '../enums/QuestionType.schema'

export const EnumQuestionTypeFieldUpdateOperationsInputObjectSchema: z.ZodType<Prisma.EnumQuestionTypeFieldUpdateOperationsInput, Prisma.EnumQuestionTypeFieldUpdateOperationsInput> = z.object({
  set: QuestionTypeSchema.optional()
}).strict();
export const EnumQuestionTypeFieldUpdateOperationsInputObjectZodSchema = z.object({
  set: QuestionTypeSchema.optional()
}).strict();
