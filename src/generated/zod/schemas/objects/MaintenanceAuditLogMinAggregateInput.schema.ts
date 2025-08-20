import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAuditLogMinAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogMinAggregateInputType, Prisma.MaintenanceAuditLogMinAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  action: z.literal(true).optional(),
  oldValue: z.literal(true).optional(),
  newValue: z.literal(true).optional(),
  description: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  maintenanceId: z.literal(true).optional(),
  userId: z.literal(true).optional()
}).strict();
export const MaintenanceAuditLogMinAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  action: z.literal(true).optional(),
  oldValue: z.literal(true).optional(),
  newValue: z.literal(true).optional(),
  description: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  maintenanceId: z.literal(true).optional(),
  userId: z.literal(true).optional()
}).strict();
