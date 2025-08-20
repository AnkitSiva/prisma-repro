import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const EquipmentCountAggregateInputObjectSchema: z.ZodType<Prisma.EquipmentCountAggregateInputType, Prisma.EquipmentCountAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  name: z.literal(true).optional(),
  description: z.literal(true).optional(),
  mainPhotoUrl: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  customerId: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
export const EquipmentCountAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  name: z.literal(true).optional(),
  description: z.literal(true).optional(),
  mainPhotoUrl: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  customerId: z.literal(true).optional(),
  _all: z.literal(true).optional()
}).strict();
