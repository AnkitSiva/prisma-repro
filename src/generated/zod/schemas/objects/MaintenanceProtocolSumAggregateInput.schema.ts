import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceProtocolSumAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolSumAggregateInputType, Prisma.MaintenanceProtocolSumAggregateInputType> = z.object({
  revision: z.literal(true).optional()
}).strict();
export const MaintenanceProtocolSumAggregateInputObjectZodSchema = z.object({
  revision: z.literal(true).optional()
}).strict();
