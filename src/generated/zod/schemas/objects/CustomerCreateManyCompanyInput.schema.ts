import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const CustomerCreateManyCompanyInputObjectSchema: z.ZodType<Prisma.CustomerCreateManyCompanyInput, Prisma.CustomerCreateManyCompanyInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  contactPerson: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional()
}).strict();
export const CustomerCreateManyCompanyInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  contactPerson: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional()
}).strict();
