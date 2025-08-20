import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceQuestionCountAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCountAggregateInputType, Prisma.MaintenanceQuestionCountAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  text: z.literal(true).optional(),
  type: z.literal(true).optional(),
  required: z.literal(true).optional(),
  order: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  maintenanceTypeId: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
export const MaintenanceQuestionCountAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  text: z.literal(true).optional(),
  type: z.literal(true).optional(),
  required: z.literal(true).optional(),
  order: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  maintenanceTypeId: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
