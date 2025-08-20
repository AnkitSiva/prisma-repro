import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CompanyUpdateWithoutCustomersInputObjectSchema } from './CompanyUpdateWithoutCustomersInput.schema';
import { CompanyUncheckedUpdateWithoutCustomersInputObjectSchema } from './CompanyUncheckedUpdateWithoutCustomersInput.schema';
import { CompanyCreateWithoutCustomersInputObjectSchema } from './CompanyCreateWithoutCustomersInput.schema';
import { CompanyUncheckedCreateWithoutCustomersInputObjectSchema } from './CompanyUncheckedCreateWithoutCustomersInput.schema';
import { CompanyWhereInputObjectSchema } from './CompanyWhereInput.schema'

export const CompanyUpsertWithoutCustomersInputObjectSchema: z.ZodType<Prisma.CompanyUpsertWithoutCustomersInput, Prisma.CompanyUpsertWithoutCustomersInput> = z.object({
  update: z.union([z.lazy(() => CompanyUpdateWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUncheckedUpdateWithoutCustomersInputObjectSchema)]),
  create: z.union([z.lazy(() => CompanyCreateWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUncheckedCreateWithoutCustomersInputObjectSchema)]),
  where: z.lazy(() => CompanyWhereInputObjectSchema).optional()
}).strict();
export const CompanyUpsertWithoutCustomersInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => CompanyUpdateWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUncheckedUpdateWithoutCustomersInputObjectSchema)]),
  create: z.union([z.lazy(() => CompanyCreateWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUncheckedCreateWithoutCustomersInputObjectSchema)]),
  where: z.lazy(() => CompanyWhereInputObjectSchema).optional()
}).strict();
