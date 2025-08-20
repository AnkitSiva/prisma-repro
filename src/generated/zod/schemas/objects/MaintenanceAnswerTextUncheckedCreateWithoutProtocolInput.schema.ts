import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextUncheckedCreateWithoutProtocolInput, Prisma.MaintenanceAnswerTextUncheckedCreateWithoutProtocolInput> = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  questionId: z.string()
}).strict();
export const MaintenanceAnswerTextUncheckedCreateWithoutProtocolInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  questionId: z.string()
}).strict();
