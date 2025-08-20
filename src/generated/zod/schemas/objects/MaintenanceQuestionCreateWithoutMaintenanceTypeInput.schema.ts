import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInput.schema';
import { MaintenanceAnswerTextCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextCreateNestedManyWithoutQuestionInput.schema';
import { MaintenanceAnswerDateCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateCreateNestedManyWithoutQuestionInput.schema'

export const MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCreateWithoutMaintenanceTypeInput, Prisma.MaintenanceQuestionCreateWithoutMaintenanceTypeInput> = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionCreateWithoutMaintenanceTypeInputObjectZodSchema = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
