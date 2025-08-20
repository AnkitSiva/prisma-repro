import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateNestedOneWithoutBooleanAnswersInputObjectSchema } from './MaintenanceProtocolCreateNestedOneWithoutBooleanAnswersInput.schema'

export const MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanCreateWithoutQuestionInput, Prisma.MaintenanceAnswerBooleanCreateWithoutQuestionInput> = z.object({
  id: z.string().optional(),
  value: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocol: z.lazy(() => MaintenanceProtocolCreateNestedOneWithoutBooleanAnswersInputObjectSchema)
}).strict();
export const MaintenanceAnswerBooleanCreateWithoutQuestionInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocol: z.lazy(() => MaintenanceProtocolCreateNestedOneWithoutBooleanAnswersInputObjectSchema)
}).strict();
