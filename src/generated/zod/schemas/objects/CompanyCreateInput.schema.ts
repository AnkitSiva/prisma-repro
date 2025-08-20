import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserCreateNestedManyWithoutCompanyInputObjectSchema } from './UserCreateNestedManyWithoutCompanyInput.schema';
import { CustomerCreateNestedManyWithoutCompanyInputObjectSchema } from './CustomerCreateNestedManyWithoutCompanyInput.schema'

export const CompanyCreateInputObjectSchema: z.ZodType<Prisma.CompanyCreateInput, Prisma.CompanyCreateInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  users: z.lazy(() => UserCreateNestedManyWithoutCompanyInputObjectSchema).optional(),
  customers: z.lazy(() => CustomerCreateNestedManyWithoutCompanyInputObjectSchema).optional()
}).strict();
export const CompanyCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  users: z.lazy(() => UserCreateNestedManyWithoutCompanyInputObjectSchema).optional(),
  customers: z.lazy(() => CustomerCreateNestedManyWithoutCompanyInputObjectSchema).optional()
}).strict();
