import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { UserUpdateManyWithoutCompanyNestedInputObjectSchema } from './UserUpdateManyWithoutCompanyNestedInput.schema';
import { CustomerUpdateManyWithoutCompanyNestedInputObjectSchema } from './CustomerUpdateManyWithoutCompanyNestedInput.schema'

export const CompanyUpdateInputObjectSchema: z.ZodType<Prisma.CompanyUpdateInput, Prisma.CompanyUpdateInput> = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  address: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  email: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  phone: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  users: z.lazy(() => UserUpdateManyWithoutCompanyNestedInputObjectSchema).optional(),
  customers: z.lazy(() => CustomerUpdateManyWithoutCompanyNestedInputObjectSchema).optional()
}).strict();
export const CompanyUpdateInputObjectZodSchema = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  address: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  email: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  phone: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  users: z.lazy(() => UserUpdateManyWithoutCompanyNestedInputObjectSchema).optional(),
  customers: z.lazy(() => CustomerUpdateManyWithoutCompanyNestedInputObjectSchema).optional()
}).strict();
