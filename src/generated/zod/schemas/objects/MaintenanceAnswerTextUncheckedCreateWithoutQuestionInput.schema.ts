import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUncheckedCreateWithoutQuestionInput, Prisma.MaintenanceAnswerTextUncheckedCreateWithoutQuestionInput> = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string()
}).strict();
export const MaintenanceAnswerTextUncheckedCreateWithoutQuestionInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string()
}).strict();
