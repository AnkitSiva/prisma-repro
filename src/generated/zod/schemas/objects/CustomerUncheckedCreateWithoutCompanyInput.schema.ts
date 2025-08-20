import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentUncheckedCreateNestedManyWithoutCustomerInputObjectSchema } from './EquipmentUncheckedCreateNestedManyWithoutCustomerInput.schema'

export const CustomerUncheckedCreateWithoutCompanyInputObjectSchema: z.ZodType<Prisma.CustomerUncheckedCreateWithoutCompanyInput, Prisma.CustomerUncheckedCreateWithoutCompanyInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  contactPerson: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentUncheckedCreateNestedManyWithoutCustomerInputObjectSchema).optional()
}).strict();
export const CustomerUncheckedCreateWithoutCompanyInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  address: z.string().nullish(),
  email: z.string().nullish(),
  phone: z.string().nullish(),
  contactPerson: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipment: z.lazy(() => EquipmentUncheckedCreateNestedManyWithoutCustomerInputObjectSchema).optional()
}).strict();
