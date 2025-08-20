import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CompanyCreateNestedOneWithoutCustomersInputObjectSchema } from './CompanyCreateNestedOneWithoutCustomersInput.schema';
import { EquipmentCreateNestedManyWithoutCustomerInputObjectSchema } from './EquipmentCreateNestedManyWithoutCustomerInput.schema'

export const CustomerCreateInputObjectSchema: z.ZodType<Prisma.CustomerCreateInput, Prisma.CustomerCreateInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  contactPerson: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  company: z.lazy(() => CompanyCreateNestedOneWithoutCustomersInputObjectSchema),
  equipment: z.lazy(() => EquipmentCreateNestedManyWithoutCustomerInputObjectSchema).optional()
}).strict();
export const CustomerCreateInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  contactPerson: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  company: z.lazy(() => CompanyCreateNestedOneWithoutCustomersInputObjectSchema),
  equipment: z.lazy(() => EquipmentCreateNestedManyWithoutCustomerInputObjectSchema).optional()
}).strict();
