import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInput, Prisma.MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInput> = z.object({
  id: z.string().optional(),
  value: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string()
}).strict();
export const MaintenanceAnswerBooleanUncheckedCreateWithoutQuestionInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string()
}).strict();
