import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CompanyCreateWithoutUsersInputObjectSchema } from './CompanyCreateWithoutUsersInput.schema';
import { CompanyUncheckedCreateWithoutUsersInputObjectSchema } from './CompanyUncheckedCreateWithoutUsersInput.schema';
import { CompanyCreateOrConnectWithoutUsersInputObjectSchema } from './CompanyCreateOrConnectWithoutUsersInput.schema';
import { CompanyUpsertWithoutUsersInputObjectSchema } from './CompanyUpsertWithoutUsersInput.schema';
import { CompanyWhereUniqueInputObjectSchema } from './CompanyWhereUniqueInput.schema';
import { CompanyUpdateToOneWithWhereWithoutUsersInputObjectSchema } from './CompanyUpdateToOneWithWhereWithoutUsersInput.schema';
import { CompanyUpdateWithoutUsersInputObjectSchema } from './CompanyUpdateWithoutUsersInput.schema';
import { CompanyUncheckedUpdateWithoutUsersInputObjectSchema } from './CompanyUncheckedUpdateWithoutUsersInput.schema'

export const CompanyUpdateOneRequiredWithoutUsersNestedInputObjectSchema: z.ZodType<Prisma.CompanyUpdateOneRequiredWithoutUsersNestedInput, Prisma.CompanyUpdateOneRequiredWithoutUsersNestedInput> = z.object({
  create: z.union([z.lazy(() => CompanyCreateWithoutUsersInputObjectSchema), z.lazy(() => CompanyUncheckedCreateWithoutUsersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CompanyCreateOrConnectWithoutUsersInputObjectSchema).optional(),
  upsert: z.lazy(() => CompanyUpsertWithoutUsersInputObjectSchema).optional(),
  connect: z.lazy(() => CompanyWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => CompanyUpdateToOneWithWhereWithoutUsersInputObjectSchema), z.lazy(() => CompanyUpdateWithoutUsersInputObjectSchema), z.lazy(() => CompanyUncheckedUpdateWithoutUsersInputObjectSchema)]).optional()
}).strict();
export const CompanyUpdateOneRequiredWithoutUsersNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => CompanyCreateWithoutUsersInputObjectSchema), z.lazy(() => CompanyUncheckedCreateWithoutUsersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CompanyCreateOrConnectWithoutUsersInputObjectSchema).optional(),
  upsert: z.lazy(() => CompanyUpsertWithoutUsersInputObjectSchema).optional(),
  connect: z.lazy(() => CompanyWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => CompanyUpdateToOneWithWhereWithoutUsersInputObjectSchema), z.lazy(() => CompanyUpdateWithoutUsersInputObjectSchema), z.lazy(() => CompanyUncheckedUpdateWithoutUsersInputObjectSchema)]).optional()
}).strict();
