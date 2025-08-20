import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceTypeAvgAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeAvgAggregateInputType, Prisma.MaintenanceTypeAvgAggregateInputType> = z.object({
  intervalValue: z.literal(true).optional()
}).strict();
export const MaintenanceTypeAvgAggregateInputObjectZodSchema = z.object({
  intervalValue: z.literal(true).optional()
}).strict();
