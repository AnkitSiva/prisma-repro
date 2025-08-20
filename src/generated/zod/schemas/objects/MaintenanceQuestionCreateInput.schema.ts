import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { MaintenanceTypeCreateNestedOneWithoutQuestionsInputObjectSchema } from './MaintenanceTypeCreateNestedOneWithoutQuestionsInput.schema';
import { MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInput.schema';
import { MaintenanceAnswerTextCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextCreateNestedManyWithoutQuestionInput.schema';
import { MaintenanceAnswerDateCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateCreateNestedManyWithoutQuestionInput.schema'

export const MaintenanceQuestionCreateInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCreateInput, Prisma.MaintenanceQuestionCreateInput> = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceType: z.lazy(() => MaintenanceTypeCreateNestedOneWithoutQuestionsInputObjectSchema),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceType: z.lazy(() => MaintenanceTypeCreateNestedOneWithoutQuestionsInputObjectSchema),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
