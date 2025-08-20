import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceTypeSumAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeSumAggregateInputType, Prisma.MaintenanceTypeSumAggregateInputType> = z.object({
  intervalValue: z.literal(true).optional()
}).strict();
export const MaintenanceTypeSumAggregateInputObjectZodSchema = z.object({
  intervalValue: z.literal(true).optional()
}).strict();
