import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CompanyUpdateWithoutUsersInputObjectSchema } from './CompanyUpdateWithoutUsersInput.schema';
import { CompanyUncheckedUpdateWithoutUsersInputObjectSchema } from './CompanyUncheckedUpdateWithoutUsersInput.schema';
import { CompanyCreateWithoutUsersInputObjectSchema } from './CompanyCreateWithoutUsersInput.schema';
import { CompanyUncheckedCreateWithoutUsersInputObjectSchema } from './CompanyUncheckedCreateWithoutUsersInput.schema';
import { CompanyWhereInputObjectSchema } from './CompanyWhereInput.schema'

export const CompanyUpsertWithoutUsersInputObjectSchema: z.ZodType<Prisma.CompanyUpsertWithoutUsersInput, Prisma.CompanyUpsertWithoutUsersInput> = z.object({
  update: z.union([z.lazy(() => CompanyUpdateWithoutUsersInputObjectSchema), z.lazy(() => CompanyUncheckedUpdateWithoutUsersInputObjectSchema)]),
  create: z.union([z.lazy(() => CompanyCreateWithoutUsersInputObjectSchema), z.lazy(() => CompanyUncheckedCreateWithoutUsersInputObjectSchema)]),
  where: z.lazy(() => CompanyWhereInputObjectSchema).optional()
}).strict();
export const CompanyUpsertWithoutUsersInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => CompanyUpdateWithoutUsersInputObjectSchema), z.lazy(() => CompanyUncheckedUpdateWithoutUsersInputObjectSchema)]),
  create: z.union([z.lazy(() => CompanyCreateWithoutUsersInputObjectSchema), z.lazy(() => CompanyUncheckedCreateWithoutUsersInputObjectSchema)]),
  where: z.lazy(() => CompanyWhereInputObjectSchema).optional()
}).strict();
