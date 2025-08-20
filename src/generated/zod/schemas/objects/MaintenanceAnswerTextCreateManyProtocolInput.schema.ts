import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerTextCreateManyProtocolInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextCreateManyProtocolInput, Prisma.MaintenanceAnswerTextCreateManyProtocolInput> = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  questionId: z.string()
}).strict();
export const MaintenanceAnswerTextCreateManyProtocolInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  questionId: z.string()
}).strict();
