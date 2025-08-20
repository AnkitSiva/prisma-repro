import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateNestedOneWithoutDateAnswersInputObjectSchema } from './MaintenanceProtocolCreateNestedOneWithoutDateAnswersInput.schema'

export const MaintenanceAnswerDateCreateWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateCreateWithoutQuestionInput, Prisma.MaintenanceAnswerDateCreateWithoutQuestionInput> = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocol: z.lazy(() => MaintenanceProtocolCreateNestedOneWithoutDateAnswersInputObjectSchema)
}).strict();
export const MaintenanceAnswerDateCreateWithoutQuestionInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocol: z.lazy(() => MaintenanceProtocolCreateNestedOneWithoutDateAnswersInputObjectSchema)
}).strict();
