import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerBooleanCreateManyQuestionInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanCreateManyQuestionInput, Prisma.MaintenanceAnswerBooleanCreateManyQuestionInput> = z.object({
  id: z.string().optional(),
  value: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string()
}).strict();
export const MaintenanceAnswerBooleanCreateManyQuestionInputObjectZodSchema = z.object({
  id: z.string().optional(),
  value: z.boolean(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  protocolId: z.string()
}).strict();
