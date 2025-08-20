import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceQuestionAvgAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionAvgAggregateInputType, Prisma.MaintenanceQuestionAvgAggregateInputType> = z.object({
  order: z.literal(true).optional()
}).strict();
export const MaintenanceQuestionAvgAggregateInputObjectZodSchema = z.object({
  order: z.literal(true).optional()
}).strict();
