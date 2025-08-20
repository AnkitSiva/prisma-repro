import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInput.schema';
import { MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInput.schema';
import { MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInputObjectSchema } from './MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInput.schema'

export const MaintenanceQuestionUncheckedCreateInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionUncheckedCreateInput, Prisma.MaintenanceQuestionUncheckedCreateInput> = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceTypeId: z.string(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
export const MaintenanceQuestionUncheckedCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  text: z.string(),
  type: QuestionTypeSchema,
  required: z.boolean().optional(),
  order: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceTypeId: z.string(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateUncheckedCreateNestedManyWithoutQuestionInputObjectSchema).optional()
}).strict();
