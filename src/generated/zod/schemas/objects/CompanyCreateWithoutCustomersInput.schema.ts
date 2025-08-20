import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserCreateNestedManyWithoutCompanyInputObjectSchema } from './UserCreateNestedManyWithoutCompanyInput.schema'

export const CompanyCreateWithoutCustomersInputObjectSchema: z.ZodType<Prisma.CompanyCreateWithoutCustomersInput, Prisma.CompanyCreateWithoutCustomersInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  users: z.lazy(() => UserCreateNestedManyWithoutCompanyInputObjectSchema).optional()
}).strict();
export const CompanyCreateWithoutCustomersInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  users: z.lazy(() => UserCreateNestedManyWithoutCompanyInputObjectSchema).optional()
}).strict();
