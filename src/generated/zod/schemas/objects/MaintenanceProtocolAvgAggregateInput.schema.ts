import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceProtocolAvgAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolAvgAggregateInputType, Prisma.MaintenanceProtocolAvgAggregateInputType> = z.object({
  revision: z.literal(true).optional()
}).strict();
export const MaintenanceProtocolAvgAggregateInputObjectZodSchema = z.object({
  revision: z.literal(true).optional()
}).strict();
