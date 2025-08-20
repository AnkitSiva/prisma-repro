import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const CustomerUncheckedCreateWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.CustomerUncheckedCreateWithoutEquipmentInput, Prisma.CustomerUncheckedCreateWithoutEquipmentInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  contactPerson: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  companyId: z.string()
}).strict();
export const CustomerUncheckedCreateWithoutEquipmentInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  contactPerson: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  companyId: z.string()
}).strict();
