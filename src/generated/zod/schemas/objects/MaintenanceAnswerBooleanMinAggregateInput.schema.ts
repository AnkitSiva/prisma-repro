import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerBooleanMinAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanMinAggregateInputType, Prisma.MaintenanceAnswerBooleanMinAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  value: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  protocolId: z.literal(true).optional(),
  questionId: z.literal(true).optional()
}).strict();
export const MaintenanceAnswerBooleanMinAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  value: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  protocolId: z.literal(true).optional(),
  questionId: z.literal(true).optional()
}).strict();
