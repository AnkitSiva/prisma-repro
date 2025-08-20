import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CompanyCreateWithoutCustomersInputObjectSchema } from './CompanyCreateWithoutCustomersInput.schema';
import { CompanyUncheckedCreateWithoutCustomersInputObjectSchema } from './CompanyUncheckedCreateWithoutCustomersInput.schema';
import { CompanyCreateOrConnectWithoutCustomersInputObjectSchema } from './CompanyCreateOrConnectWithoutCustomersInput.schema';
import { CompanyUpsertWithoutCustomersInputObjectSchema } from './CompanyUpsertWithoutCustomersInput.schema';
import { CompanyWhereUniqueInputObjectSchema } from './CompanyWhereUniqueInput.schema';
import { CompanyUpdateToOneWithWhereWithoutCustomersInputObjectSchema } from './CompanyUpdateToOneWithWhereWithoutCustomersInput.schema';
import { CompanyUpdateWithoutCustomersInputObjectSchema } from './CompanyUpdateWithoutCustomersInput.schema';
import { CompanyUncheckedUpdateWithoutCustomersInputObjectSchema } from './CompanyUncheckedUpdateWithoutCustomersInput.schema'

export const CompanyUpdateOneRequiredWithoutCustomersNestedInputObjectSchema: z.ZodType<Prisma.CompanyUpdateOneRequiredWithoutCustomersNestedInput, Prisma.CompanyUpdateOneRequiredWithoutCustomersNestedInput> = z.object({
  create: z.union([z.lazy(() => CompanyCreateWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUncheckedCreateWithoutCustomersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CompanyCreateOrConnectWithoutCustomersInputObjectSchema).optional(),
  upsert: z.lazy(() => CompanyUpsertWithoutCustomersInputObjectSchema).optional(),
  connect: z.lazy(() => CompanyWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => CompanyUpdateToOneWithWhereWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUpdateWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUncheckedUpdateWithoutCustomersInputObjectSchema)]).optional()
}).strict();
export const CompanyUpdateOneRequiredWithoutCustomersNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => CompanyCreateWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUncheckedCreateWithoutCustomersInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CompanyCreateOrConnectWithoutCustomersInputObjectSchema).optional(),
  upsert: z.lazy(() => CompanyUpsertWithoutCustomersInputObjectSchema).optional(),
  connect: z.lazy(() => CompanyWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => CompanyUpdateToOneWithWhereWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUpdateWithoutCustomersInputObjectSchema), z.lazy(() => CompanyUncheckedUpdateWithoutCustomersInputObjectSchema)]).optional()
}).strict();
