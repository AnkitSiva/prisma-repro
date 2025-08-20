import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceCountAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceCountAggregateInputType, Prisma.MaintenanceCountAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  scheduledAt: z.literal(true).optional(),
  completedAt: z.literal(true).optional(),
  status: z.literal(true).optional(),
  notes: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  equipmentId: z.literal(true).optional(),
  maintenanceTypeId: z.literal(true).optional(),
  assignedToId: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
export const MaintenanceCountAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  scheduledAt: z.literal(true).optional(),
  completedAt: z.literal(true).optional(),
  status: z.literal(true).optional(),
  notes: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  equipmentId: z.literal(true).optional(),
  maintenanceTypeId: z.literal(true).optional(),
  assignedToId: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
