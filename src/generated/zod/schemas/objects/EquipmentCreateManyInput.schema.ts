import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const EquipmentCreateManyInputObjectSchema: z.ZodType<Prisma.EquipmentCreateManyInput, Prisma.EquipmentCreateManyInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customerId: z.string()
}).strict();
export const EquipmentCreateManyInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customerId: z.string()
}).strict();
