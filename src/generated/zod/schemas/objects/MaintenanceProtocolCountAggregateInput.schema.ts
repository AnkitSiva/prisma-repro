import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceProtocolCountAggregateInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCountAggregateInputType, Prisma.MaintenanceProtocolCountAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  revision: z.literal(true).optional(),
  signatureUrl: z.literal(true).optional(),
  signedAt: z.literal(true).optional(),
  signedBy: z.literal(true).optional(),
  completedAt: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  maintenanceId: z.literal(true).optional(),
  createdById: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
export const MaintenanceProtocolCountAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  revision: z.literal(true).optional(),
  signatureUrl: z.literal(true).optional(),
  signedAt: z.literal(true).optional(),
  signedBy: z.literal(true).optional(),
  completedAt: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  maintenanceId: z.literal(true).optional(),
  createdById: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
