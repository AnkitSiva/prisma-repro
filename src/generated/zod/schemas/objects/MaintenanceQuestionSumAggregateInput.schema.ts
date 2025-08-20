import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceQuestionSumAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionSumAggregateInputType, Prisma.MaintenanceQuestionSumAggregateInputType> = z.object({
  order: z.literal(true).optional()
}).strict();
export const MaintenanceQuestionSumAggregateInputObjectZodSchema = z.object({
  order: z.literal(true).optional()
}).strict();
