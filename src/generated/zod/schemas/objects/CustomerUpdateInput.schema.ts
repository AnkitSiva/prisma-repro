import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { CompanyUpdateOneRequiredWithoutCustomersNestedInputObjectSchema } from './CompanyUpdateOneRequiredWithoutCustomersNestedInput.schema';
import { EquipmentUpdateManyWithoutCustomerNestedInputObjectSchema } from './EquipmentUpdateManyWithoutCustomerNestedInput.schema'

export const CustomerUpdateInputObjectSchema: z.ZodType<Prisma.CustomerUpdateInput, Prisma.CustomerUpdateInput> = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  address: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  email: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  phone: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  contactPerson: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  company: z.lazy(() => CompanyUpdateOneRequiredWithoutCustomersNestedInputObjectSchema).optional(),
  equipment: z.lazy(() => EquipmentUpdateManyWithoutCustomerNestedInputObjectSchema).optional()
}).strict();
export const CustomerUpdateInputObjectZodSchema = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  address: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  email: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  phone: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  contactPerson: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  company: z.lazy(() => CompanyUpdateOneRequiredWithoutCustomersNestedInputObjectSchema).optional(),
  equipment: z.lazy(() => EquipmentUpdateManyWithoutCustomerNestedInputObjectSchema).optional()
}).strict();
