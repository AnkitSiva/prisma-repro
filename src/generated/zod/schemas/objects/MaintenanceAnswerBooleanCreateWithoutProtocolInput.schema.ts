import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionCreateNestedOneWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionCreateNestedOneWithoutBooleanAnswersInput.schema'

export const MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanCreateWithoutProtocolInput, Prisma.MaintenanceAnswerBooleanCreateWithoutProtocolInput> = z.object({
  id: z.string().optional(),
  value: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  question: z.lazy(() => MaintenanceQuestionCreateNestedOneWithoutBooleanAnswersInputObjectSchema)
}).strict();
export const MaintenanceAnswerBooleanCreateWithoutProtocolInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  question: z.lazy(() => MaintenanceQuestionCreateNestedOneWithoutBooleanAnswersInputObjectSchema)
}).strict();
