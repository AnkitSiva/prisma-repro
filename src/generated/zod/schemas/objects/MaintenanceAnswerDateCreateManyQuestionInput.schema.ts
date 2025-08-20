import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerDateCreateManyQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateCreateManyQuestionInput, Prisma.MaintenanceAnswerDateCreateManyQuestionInput> = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string()
}).strict();
export const MaintenanceAnswerDateCreateManyQuestionInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.date(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string()
}).strict();
