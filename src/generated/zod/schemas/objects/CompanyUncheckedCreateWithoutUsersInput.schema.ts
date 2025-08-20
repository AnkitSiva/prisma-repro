import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerUncheckedCreateNestedManyWithoutCompanyInputObjectSchema } from './CustomerUncheckedCreateNestedManyWithoutCompanyInput.schema'

export const CompanyUncheckedCreateWithoutUsersInputObjectSchema: z.ZodType<Prisma.CompanyUncheckedCreateWithoutUsersInput, Prisma.CompanyUncheckedCreateWithoutUsersInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customers: z.lazy(() => CustomerUncheckedCreateNestedManyWithoutCompanyInputObjectSchema).optional()
}).strict();
export const CompanyUncheckedCreateWithoutUsersInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  customers: z.lazy(() => CustomerUncheckedCreateNestedManyWithoutCompanyInputObjectSchema).optional()
}).strict();
