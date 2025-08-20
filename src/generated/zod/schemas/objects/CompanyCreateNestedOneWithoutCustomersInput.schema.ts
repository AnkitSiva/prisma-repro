import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CompanyCreateWithoutCustomersInputObjectSchema } from './CompanyCreateWithoutCustomersInput.schema';
import { CompanyUncheckedCreateWithoutCustomersInputObjectSchema } from './CompanyUncheckedCreateWithoutCustomersInput.schema';
import { CompanyCreateOrConnectWithoutCustomersInputObjectSchema } from './CompanyCreateOrConnectWithoutCustomersInput.schema';
import { CompanyWhereUniqueInputObjectSchema } from './CompanyWhereUniqueInput.schema'

export const CompanyCreateNestedOneWithoutCustomersInputObjectSchema: z.ZodType<Prisma.CompanyCreateNestedOneWithoutCustomersInput, Prisma.CompanyCreateNestedOneWithoutCustomersInput> = z.object({
  create: z.union([z.lazy(() => CompanyCreateWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUncheckedCreateWithoutCustomersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CompanyCreateOrConnectWithoutCustomersInputObjectSchema).optional(),
  connect: z.lazy(() => CompanyWhereUniqueInputObjectSchema).optional()
}).strict();
export const CompanyCreateNestedOneWithoutCustomersInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => CompanyCreateWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUncheckedCreateWithoutCustomersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CompanyCreateOrConnectWithoutCustomersInputObjectSchema).optional(),
  connect: z.lazy(() => CompanyWhereUniqueInputObjectSchema).optional()
}).strict();
