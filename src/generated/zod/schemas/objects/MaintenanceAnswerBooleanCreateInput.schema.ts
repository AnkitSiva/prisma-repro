import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateNestedOneWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolCreateNestedOneWithoutBooleanAnswersInput.schema';
import { MaintenanceQuestionCreateNestedOneWithoutBooleanAnswersInputObjectSchema } from './MaintenanceQuestionCreateNestedOneWithoutBooleanAnswersInput.schema'

export const MaintenanceAnswerBooleanCreateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanCreateInput, Prisma.MaintenanceAnswerBooleanCreateInput> = z.object({
  id: z.string().optional(),
  value: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocol: z.lazy(() => MaintenanceProtocolCreateNestedOneWithoutBooleanAnswersInputObjectSchema),
  question: z.lazy(() => MaintenanceQuestionCreateNestedOneWithoutBooleanAnswersInputObjectSchema)
}).strict();
export const MaintenanceAnswerBooleanCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocol: z.lazy(() => MaintenanceProtocolCreateNestedOneWithoutBooleanAnswersInputObjectSchema),
  question: z.lazy(() => MaintenanceQuestionCreateNestedOneWithoutBooleanAnswersInputObjectSchema)
}).strict();
