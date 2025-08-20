import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateNestedOneWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolCreateNestedOneWithoutDateAnswersInput.schema';
import { MaintenanceQuestionCreateNestedOneWithoutDateAnswersInputObjectSchema } from './MaintenanceQuestionCreateNestedOneWithoutDateAnswersInput.schema'

export const MaintenanceAnswerDateCreateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateCreateInput, Prisma.MaintenanceAnswerDateCreateInput> = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocol: z.lazy(() => MaintenanceProtocolCreateNestedOneWithoutDateAnswersInputObjectSchema),
  question: z.lazy(() => MaintenanceQuestionCreateNestedOneWithoutDateAnswersInputObjectSchema)
}).strict();
export const MaintenanceAnswerDateCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocol: z.lazy(() => MaintenanceProtocolCreateNestedOneWithoutDateAnswersInputObjectSchema),
  question: z.lazy(() => MaintenanceQuestionCreateNestedOneWithoutDateAnswersInputObjectSchema)
}).strict();
