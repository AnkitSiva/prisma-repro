import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerBooleanUncheckedCreateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUncheckedCreateInput, Prisma.MaintenanceAnswerBooleanUncheckedCreateInput> = z.object({
  id: z.string().optional(),
  value: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string(),
  questionId: z.string()
}).strict();
export const MaintenanceAnswerBooleanUncheckedCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string(),
  questionId: z.string()
}).strict();
