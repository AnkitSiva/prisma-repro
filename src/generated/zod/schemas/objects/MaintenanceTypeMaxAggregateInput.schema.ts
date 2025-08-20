import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceTypeMaxAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeMaxAggregateInputType, Prisma.MaintenanceTypeMaxAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  name: z.literal(true).optional(),
  description: z.literal(true).optional(),
  intervalType: z.literal(true).optional(),
  intervalValue: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  equipmentId: z.literal(true).optional()
}).strict();
export const MaintenanceTypeMaxAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  name: z.literal(true).optional(),
  description: z.literal(true).optional(),
  intervalType: z.literal(true).optional(),
  intervalValue: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  equipmentId: z.literal(true).optional()
}).strict();
