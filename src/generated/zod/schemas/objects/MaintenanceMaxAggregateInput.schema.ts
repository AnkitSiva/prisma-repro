import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceMaxAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceMaxAggregateInputType, Prisma.MaintenanceMaxAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  scheduledAt: z.literal(true).optional(),
  completedAt: z.literal(true).optional(),
  status: z.literal(true).optional(),
  notes: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  equipmentId: z.literal(true).optional(),
  maintenanceTypeId: z.literal(true).optional(),
  assignedToId: z.literal(true).optional()
}).strict();
export const MaintenanceMaxAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  scheduledAt: z.literal(true).optional(),
  completedAt: z.literal(true).optional(),
  status: z.literal(true).optional(),
  notes: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  equipmentId: z.literal(true).optional(),
  maintenanceTypeId: z.literal(true).optional(),
  assignedToId: z.literal(true).optional()
}).strict();
