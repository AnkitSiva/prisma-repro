import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateNestedOneWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolCreateNestedOneWithoutTextAnswersInput.schema';
import { MaintenanceQuestionCreateNestedOneWithoutTextAnswersInputObjectSchema } from './MaintenanceQuestionCreateNestedOneWithoutTextAnswersInput.schema'

export const MaintenanceAnswerTextCreateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextCreateInput, Prisma.MaintenanceAnswerTextCreateInput> = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocol: z.lazy(() => MaintenanceProtocolCreateNestedOneWithoutTextAnswersInputObjectSchema),
  question: z.lazy(() => MaintenanceQuestionCreateNestedOneWithoutTextAnswersInputObjectSchema)
}).strict();
export const MaintenanceAnswerTextCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocol: z.lazy(() => MaintenanceProtocolCreateNestedOneWithoutTextAnswersInputObjectSchema),
  question: z.lazy(() => MaintenanceQuestionCreateNestedOneWithoutTextAnswersInputObjectSchema)
}).strict();
