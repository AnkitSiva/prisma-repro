import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInput.schema';
import { MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInput.schema'

export const MaintenanceQuestionUncheckedCreateWithoutDateAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUncheckedCreateWithoutDateAnswersInput, Prisma.MaintenanceQuestionUncheckedCreateWithoutDateAnswersInput> = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceTypeId: z.string(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionUncheckedCreateWithoutDateAnswersInputObjectZodSchema = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceTypeId: z.string(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
