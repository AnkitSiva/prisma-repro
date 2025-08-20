import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { MaintenanceTypeCreateNestedOneWithoutQuestionsInputObjectSchema } from './MaintenanceTypeCreateNestedOneWithoutQuestionsInput.schema';
import { MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInput.schema';
import { MaintenanceAnswerDateCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateCreateNestedManyWithoutQuestionInput.schema'

export const MaintenanceQuestionCreateWithoutTextAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCreateWithoutTextAnswersInput, Prisma.MaintenanceQuestionCreateWithoutTextAnswersInput> = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceType: z.lazy(() => MaintenanceTypeCreateNestedOneWithoutQuestionsInputObjectSchema),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionCreateWithoutTextAnswersInputObjectZodSchema = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceType: z.lazy(() => MaintenanceTypeCreateNestedOneWithoutQuestionsInputObjectSchema),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
