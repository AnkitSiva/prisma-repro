import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAuditLogCountAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogCountAggregateInputType, Prisma.MaintenanceAuditLogCountAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  action: z.literal(true).optional(),
  oldValue: z.literal(true).optional(),
  newValue: z.literal(true).optional(),
  description: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  maintenanceId: z.literal(true).optional(),
  userId: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
export const MaintenanceAuditLogCountAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  action: z.literal(true).optional(),
  oldValue: z.literal(true).optional(),
  newValue: z.literal(true).optional(),
  description: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  maintenanceId: z.literal(true).optional(),
  userId: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
