import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { MaintenanceTypeCreateNestedOneWithoutQuestionsInputObjectSchema } from './MaintenanceTypeCreateNestedOneWithoutQuestionsInput.schema';
import { MaintenanceAnswerTextCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextCreateNestedManyWithoutQuestionInput.schema';
import { MaintenanceAnswerDateCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateCreateNestedManyWithoutQuestionInput.schema'

export const MaintenanceQuestionCreateWithoutBooleanAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCreateWithoutBooleanAnswersInput, Prisma.MaintenanceQuestionCreateWithoutBooleanAnswersInput> = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceType: z.lazy(() => MaintenanceTypeCreateNestedOneWithoutQuestionsInputObjectSchema),
  textAnswers: z.lazy(() => MaintenanceAnswerTextCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionCreateWithoutBooleanAnswersInputObjectZodSchema = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceType: z.lazy(() => MaintenanceTypeCreateNestedOneWithoutQuestionsInputObjectSchema),
  textAnswers: z.lazy(() => MaintenanceAnswerTextCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
