import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserUncheckedCreateNestedManyWithoutCompanyInputObjectSchema } from './UserUncheckedCreateNestedManyWithoutCompanyInput.schema';
import { CustomerUncheckedCreateNestedManyWithoutCompanyInputObjectSchema } from './CustomerUncheckedCreateNestedManyWithoutCompanyInput.schema'

export const CompanyUncheckedCreateInputObjectSchema: z.ZodType<Prisma.CompanyUncheckedCreateInput, Prisma.CompanyUncheckedCreateInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  users: z.lazy(() => UserUncheckedCreateNestedManyWithoutCompanyInputObjectSchema).optional(),
  customers: z.lazy(() => CustomerUncheckedCreateNestedManyWithoutCompanyInputObjectSchema).optional()
}).strict();
export const CompanyUncheckedCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  users: z.lazy(() => UserUncheckedCreateNestedManyWithoutCompanyInputObjectSchema).optional(),
  customers: z.lazy(() => CustomerUncheckedCreateNestedManyWithoutCompanyInputObjectSchema).optional()
}).strict();
