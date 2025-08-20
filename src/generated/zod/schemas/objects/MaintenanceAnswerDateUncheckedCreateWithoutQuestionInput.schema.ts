import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUncheckedCreateWithoutQuestionInput, Prisma.MaintenanceAnswerDateUncheckedCreateWithoutQuestionInput> = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string()
}).strict();
export const MaintenanceAnswerDateUncheckedCreateWithoutQuestionInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string()
}).strict();
