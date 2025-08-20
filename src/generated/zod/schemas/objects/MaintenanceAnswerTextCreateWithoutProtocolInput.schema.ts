import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionCreateNestedOneWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionCreateNestedOneWithoutTextAnswersInput.schema'

export const MaintenanceAnswerTextCreateWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextCreateWithoutProtocolInput, Prisma.MaintenanceAnswerTextCreateWithoutProtocolInput> = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  question: z.lazy(() => MaintenanceQuestionCreateNestedOneWithoutTextAnswersInputObjectSchema)
}).strict();
export const MaintenanceAnswerTextCreateWithoutProtocolInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  question: z.lazy(() => MaintenanceQuestionCreateNestedOneWithoutTextAnswersInputObjectSchema)
}).strict();
