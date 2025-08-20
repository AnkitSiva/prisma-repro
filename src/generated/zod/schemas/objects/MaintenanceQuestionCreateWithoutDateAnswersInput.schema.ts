import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { MaintenanceTypeCreateNestedOneWithoutQuestionsInputObjectSchema } from './MaintenanceTypeCreateNestedOneWithoutQuestionsInput.schema';
import { MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInput.schema';
import { MaintenanceAnswerTextCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextCreateNestedManyWithoutQuestionInput.schema'

export const MaintenanceQuestionCreateWithoutDateAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCreateWithoutDateAnswersInput, Prisma.MaintenanceQuestionCreateWithoutDateAnswersInput> = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceType: z.lazy(() => MaintenanceTypeCreateNestedOneWithoutQuestionsInputObjectSchema),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionCreateWithoutDateAnswersInputObjectZodSchema = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceType: z.lazy(() => MaintenanceTypeCreateNestedOneWithoutQuestionsInputObjectSchema),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
