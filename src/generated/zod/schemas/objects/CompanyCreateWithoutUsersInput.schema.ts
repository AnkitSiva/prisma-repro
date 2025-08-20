import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerCreateNestedManyWithoutCompanyInputObjectSchema } from './CustomerCreateNestedManyWithoutCompanyInput.schema'

export const CompanyCreateWithoutUsersInputObjectSchema: z.ZodType<Prisma.CompanyCreateWithoutUsersInput, Prisma.CompanyCreateWithoutUsersInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customers: z.lazy(() => CustomerCreateNestedManyWithoutCompanyInputObjectSchema).optional()
}).strict();
export const CompanyCreateWithoutUsersInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customers: z.lazy(() => CustomerCreateNestedManyWithoutCompanyInputObjectSchema).optional()
}).strict();
