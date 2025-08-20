import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const EquipmentMinAggregateInputObjectSchema: z.ZodType<Prisma.EquipmentMinAggregateInputType, Prisma.EquipmentMinAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  name: z.literal(true).optional(),
  description: z.literal(true).optional(),
  mainPhotoUrl: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  customerId: z.literal(true).optional()
}).strict();
export const EquipmentMinAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  name: z.literal(true).optional(),
  description: z.literal(true).optional(),
  mainPhotoUrl: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  customerId: z.literal(true).optional()
}).strict();
