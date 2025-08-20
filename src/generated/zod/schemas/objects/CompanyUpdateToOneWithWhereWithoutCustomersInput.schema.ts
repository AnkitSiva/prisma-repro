import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CompanyWhereInputObjectSchema } from './CompanyWhereInput.schema';
import { CompanyUpdateWithoutCustomersInputObjectSchema } from './CompanyUpdateWithoutCustomersInput.schema';
import { CompanyUncheckedUpdateWithoutCustomersInputObjectSchema } from './CompanyUncheckedUpdateWithoutCustomersInput.schema'

export const CompanyUpdateToOneWithWhereWithoutCustomersInputObjectSchema: z.ZodType<Prisma.CompanyUpdateToOneWithWhereWithoutCustomersInput, Prisma.CompanyUpdateToOneWithWhereWithoutCustomersInput> = z.object({
  where: z.lazy(() => CompanyWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => CompanyUpdateWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUncheckedUpdateWithoutCustomersInputObjectSchema)])
}).strict();
export const CompanyUpdateToOneWithWhereWithoutCustomersInputObjectZodSchema = z.object({
  where: z.lazy(() => CompanyWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => CompanyUpdateWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUncheckedUpdateWithoutCustomersInputObjectSchema)])
}).strict();
