import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const EquipmentMaxAggregateInputObjectSchema: z.ZodType<Prisma.EquipmentMaxAggregateInputType, Prisma.EquipmentMaxAggregateInputType> = z.object({
  id: z.literal(true).optional(),
  name: z.literal(true).optional(),
  description: z.literal(true).optional(),
  mainPhotoUrl: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  customerId: z.literal(true).optional()
}).strict();
export const EquipmentMaxAggregateInputObjectZodSchema = z.object({
  id: z.literal(true).optional(),
  name: z.literal(true).optional(),
  description: z.literal(true).optional(),
  mainPhotoUrl: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional(),
  customerId: z.literal(true).optional()
}).strict();
