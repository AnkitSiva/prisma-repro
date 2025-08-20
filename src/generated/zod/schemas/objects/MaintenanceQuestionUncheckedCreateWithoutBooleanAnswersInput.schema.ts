import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInput.schema';
import { MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInput.schema'

export const MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInput, Prisma.MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInput> = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceTypeId: z.string(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionUncheckedCreateWithoutBooleanAnswersInputObjectZodSchema = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceTypeId: z.string(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
