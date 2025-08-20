import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionCreateNestedOneWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionCreateNestedOneWithoutDateAnswersInput.schema'

export const MaintenanceAnswerDateCreateWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateCreateWithoutProtocolInput, Prisma.MaintenanceAnswerDateCreateWithoutProtocolInput> = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  question: z.lazy(() => MaintenanceQuestionCreateNestedOneWithoutDateAnswersInputObjectSchema)
}).strict();
export const MaintenanceAnswerDateCreateWithoutProtocolInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  question: z.lazy(() => MaintenanceQuestionCreateNestedOneWithoutDateAnswersInputObjectSchema)
}).strict();
