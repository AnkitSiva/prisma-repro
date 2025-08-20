import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CompanyWhereUniqueInputObjectSchema } from './CompanyWhereUniqueInput.schema';
import { CompanyCreateWithoutCustomersInputObjectSchema } from './CompanyCreateWithoutCustomersInput.schema';
import { CompanyUncheckedCreateWithoutCustomersInputObjectSchema } from './CompanyUncheckedCreateWithoutCustomersInput.schema'

export const CompanyCreateOrConnectWithoutCustomersInputObjectSchema: z.ZodType<Prisma.CompanyCreateOrConnectWithoutCustomersInput, Prisma.CompanyCreateOrConnectWithoutCustomersInput> = z.object({
  where: z.lazy(() => CompanyWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => CompanyCreateWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUncheckedCreateWithoutCustomersInputObjectSchema)])
}).strict();
export const CompanyCreateOrConnectWithoutCustomersInputObjectZodSchema = z.object({
  where: z.lazy(() => CompanyWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => CompanyCreateWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUncheckedCreateWithoutCustomersInputObjectSchema)])
}).strict();
