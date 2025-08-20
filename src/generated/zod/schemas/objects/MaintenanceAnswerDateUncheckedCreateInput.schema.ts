import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerDateUncheckedCreateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUncheckedCreateInput, Prisma.MaintenanceAnswerDateUncheckedCreateInput> = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string(),
  questionId: z.string()
}).strict();
export const MaintenanceAnswerDateUncheckedCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string(),
  questionId: z.string()
}).strict();
