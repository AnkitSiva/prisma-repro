import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const CompanyCreateManyInputObjectSchema: z.ZodType<Prisma.CompanyCreateManyInput, Prisma.CompanyCreateManyInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional()
}).strict();
export const CompanyCreateManyInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional()
}).strict();
