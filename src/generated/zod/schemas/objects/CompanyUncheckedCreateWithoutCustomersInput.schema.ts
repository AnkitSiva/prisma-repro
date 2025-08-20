import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserUncheckedCreateNestedManyWithoutCompanyInputObjectSchema } from './UserUncheckedCreateNestedManyWithoutCompanyInput.schema'

export const CompanyUncheckedCreateWithoutCustomersInputObjectSchema: z.ZodType<Prisma.CompanyUncheckedCreateWithoutCustomersInput, Prisma.CompanyUncheckedCreateWithoutCustomersInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  users: z.lazy(() => UserUncheckedCreateNestedManyWithoutCompanyInputObjectSchema).optional()
}).strict();
export const CompanyUncheckedCreateWithoutCustomersInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  users: z.lazy(() => UserUncheckedCreateNestedManyWithoutCompanyInputObjectSchema).optional()
}).strict();
