import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CompanyCreateWithoutUsersInputObjectSchema } from './CompanyCreateWithoutUsersInput.schema';
import { CompanyUncheckedCreateWithoutUsersInputObjectSchema } from './CompanyUncheckedCreateWithoutUsersInput.schema';
import { CompanyCreateOrConnectWithoutUsersInputObjectSchema } from './CompanyCreateOrConnectWithoutUsersInput.schema';
import { CompanyWhereUniqueInputObjectSchema } from './CompanyWhereUniqueInput.schema'

export const CompanyCreateNestedOneWithoutUsersInputObjectSchema: z.ZodType<Prisma.CompanyCreateNestedOneWithoutUsersInput, Prisma.CompanyCreateNestedOneWithoutUsersInput> = z.object({
  create: z.union([z.lazy(() => CompanyCreateWithoutUsersInputObjectSchema), z.lazy(() => CompanyUncheckedCreateWithoutUsersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CompanyCreateOrConnectWithoutUsersInputObjectSchema).optional(),
  connect: z.lazy(() => CompanyWhereUniqueInputObjectSchema).optional()
}).strict();
export const CompanyCreateNestedOneWithoutUsersInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => CompanyCreateWithoutUsersInputObjectSchema), z.lazy(() => CompanyUncheckedCreateWithoutUsersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CompanyCreateOrConnectWithoutUsersInputObjectSchema).optional(),
  connect: z.lazy(() => CompanyWhereUniqueInputObjectSchema).optional()
}).strict();
