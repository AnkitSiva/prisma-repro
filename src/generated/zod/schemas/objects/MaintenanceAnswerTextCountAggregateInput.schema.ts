import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerTextCountAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextCountAggregateInputType, Prisma.MaintenanceAnswerTextCountAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  value: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  protocolId: z.literal(true).optional(),
  questionId: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
export const MaintenanceAnswerTextCountAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  value: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  protocolId: z.literal(true).optional(),
  questionId: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
