import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceQuestionMinAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionMinAggregateInputType, Prisma.MaintenanceQuestionMinAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  text: z.literal(true).optional(),
  type: z.literal(true).optional(),
  required: z.literal(true).optional(),
  order: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  maintenanceTypeId: z.literal(true).optional()
}).strict();
export const MaintenanceQuestionMinAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  text: z.literal(true).optional(),
  type: z.literal(true).optional(),
  required: z.literal(true).optional(),
  order: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  maintenanceTypeId: z.literal(true).optional()
}).strict();
