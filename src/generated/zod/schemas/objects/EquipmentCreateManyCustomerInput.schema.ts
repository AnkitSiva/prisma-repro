import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const EquipmentCreateManyCustomerInputObjectSchema: z.ZodType<Prisma.EquipmentCreateManyCustomerInput, Prisma.EquipmentCreateManyCustomerInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional()
}).strict();
export const EquipmentCreateManyCustomerInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  mainPhotoUrl: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional()
}).strict();
