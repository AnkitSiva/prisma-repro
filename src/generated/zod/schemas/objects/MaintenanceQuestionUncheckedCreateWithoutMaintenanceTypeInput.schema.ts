import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInput.schema';
import { MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInput.schema';
import { MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInput.schema'

export const MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInput, Prisma.MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInput> = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionUncheckedCreateWithoutMaintenanceTypeInputObjectZodSchema = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
