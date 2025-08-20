import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerTextCreateManyInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextCreateManyInput, Prisma.MaintenanceAnswerTextCreateManyInput> = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string(),
  questionId: z.string()
}).strict();
export const MaintenanceAnswerTextCreateManyInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string(),
  questionId: z.string()
}).strict();
