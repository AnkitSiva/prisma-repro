import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateUncheckedCreateWithoutProtocolInput, Prisma.MaintenanceAnswerDateUncheckedCreateWithoutProtocolInput> = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  questionId: z.string()
}).strict();
export const MaintenanceAnswerDateUncheckedCreateWithoutProtocolInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  questionId: z.string()
}).strict();
