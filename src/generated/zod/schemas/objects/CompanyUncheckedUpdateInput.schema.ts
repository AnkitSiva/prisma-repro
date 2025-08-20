import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { NullableStringFieldUpdateOperationsInputObjectSchema } from './NullableStringFieldUpdateOperationsInput.schema';
import { UserUncheckedUpdateManyWithoutCompanyNestedInputObjectSchema } from './UserUncheckedUpdateManyWithoutCompanyNestedInput.schema';
import { CustomerUncheckedUpdateManyWithoutCompanyNestedInputObjectSchema } from './CustomerUncheckedUpdateManyWithoutCompanyNestedInput.schema'

export const CompanyUncheckedUpdateInputObjectSchema: z.ZodType<Prisma.CompanyUncheckedUpdateInput, Prisma.CompanyUncheckedUpdateInput> = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  address: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  email: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  phone: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  users: z.lazy(() => UserUncheckedUpdateManyWithoutCompanyNestedInputObjectSchema).optional(),
  customers: z.lazy(() => CustomerUncheckedUpdateManyWithoutCompanyNestedInputObjectSchema).optional()
}).strict();
export const CompanyUncheckedUpdateInputObjectZodSchema = z.object({
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  address: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  email: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  phone: z.union([z.string(), z.lazy(() => NullableStringFieldUpdateOperationsInputObjectSchema)]).nullish(),
  users: z.lazy(() => UserUncheckedUpdateManyWithoutCompanyNestedInputObjectSchema).optional(),
  customers: z.lazy(() => CustomerUncheckedUpdateManyWithoutCompanyNestedInputObjectSchema).optional()
}).strict();
