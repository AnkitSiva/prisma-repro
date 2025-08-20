import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentCreateNestedManyWithoutCustomerInputObjectSchema } from './EquipmentCreateNestedManyWithoutCustomerInput.schema'

export const CustomerCreateWithoutCompanyInputObjectSchema: z.ZodType<Prisma.CustomerCreateWithoutCompanyInput, Prisma.CustomerCreateWithoutCompanyInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  contactPerson: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentCreateNestedManyWithoutCustomerInputObjectSchema).optional()
}).strict();
export const CustomerCreateWithoutCompanyInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  contactPerson: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentCreateNestedManyWithoutCustomerInputObjectSchema).optional()
}).strict();
