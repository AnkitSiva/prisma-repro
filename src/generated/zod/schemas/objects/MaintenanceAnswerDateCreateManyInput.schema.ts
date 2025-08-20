import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerDateCreateManyInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateCreateManyInput, Prisma.MaintenanceAnswerDateCreateManyInput> = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string(),
  questionId: z.string()
}).strict();
export const MaintenanceAnswerDateCreateManyInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string(),
  questionId: z.string()
}).strict();
