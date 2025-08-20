import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInput, Prisma.MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInput> = z.object({
  id: z.string().optional(),
  value: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  questionId: z.string()
}).strict();
export const MaintenanceAnswerBooleanUncheckedCreateWithoutProtocolInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  questionId: z.string()
}).strict();
