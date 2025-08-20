import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerTextUncheckedCreateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUncheckedCreateInput, Prisma.MaintenanceAnswerTextUncheckedCreateInput> = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string(),
  questionId: z.string()
}).strict();
export const MaintenanceAnswerTextUncheckedCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string(),
  questionId: z.string()
}).strict();
