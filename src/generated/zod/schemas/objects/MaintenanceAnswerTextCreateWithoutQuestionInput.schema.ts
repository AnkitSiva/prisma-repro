import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateNestedOneWithoutTextAnswersInputObjectSchema } from './MaintenanceProtocolCreateNestedOneWithoutTextAnswersInput.schema'

export const MaintenanceAnswerTextCreateWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextCreateWithoutQuestionInput, Prisma.MaintenanceAnswerTextCreateWithoutQuestionInput> = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocol: z.lazy(() => MaintenanceProtocolCreateNestedOneWithoutTextAnswersInputObjectSchema)
}).strict();
export const MaintenanceAnswerTextCreateWithoutQuestionInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocol: z.lazy(() => MaintenanceProtocolCreateNestedOneWithoutTextAnswersInputObjectSchema)
}).strict();
