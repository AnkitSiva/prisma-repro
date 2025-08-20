import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerWhereUniqueInputObjectSchema } from './CustomerWhereUniqueInput.schema';
import { CustomerUpdateWithoutCompanyInputObjectSchema } from './CustomerUpdateWithoutCompanyInput.schema';
import { CustomerUncheckedUpdateWithoutCompanyInputObjectSchema } from './CustomerUncheckedUpdateWithoutCompanyInput.schema';
import { CustomerCreateWithoutCompanyInputObjectSchema } from './CustomerCreateWithoutCompanyInput.schema';
import { CustomerUncheckedCreateWithoutCompanyInputObjectSchema } from './CustomerUncheckedCreateWithoutCompanyInput.schema'

export const CustomerUpsertWithWhereUniqueWithoutCompanyInputObjectSchema: z.ZodType<Prisma.CustomerUpsertWithWhereUniqueWithoutCompanyInput, Prisma.CustomerUpsertWithWhereUniqueWithoutCompanyInput> = z.object({
  where: z.lazy(() => CustomerWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => CustomerUpdateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUncheckedUpdateWithoutCompanyInputObjectSchema)]),
  create: z.union([z.lazy(() => CustomerCreateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutCompanyInputObjectSchema)])
}).strict();
export const CustomerUpsertWithWhereUniqueWithoutCompanyInputObjectZodSchema = z.object({
  where: z.lazy(() => CustomerWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => CustomerUpdateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUncheckedUpdateWithoutCompanyInputObjectSchema)]),
  create: z.union([z.lazy(() => CustomerCreateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutCompanyInputObjectSchema)])
}).strict();
