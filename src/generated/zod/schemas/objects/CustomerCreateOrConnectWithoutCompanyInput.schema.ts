import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerWhereUniqueInputObjectSchema } from './CustomerWhereUniqueInput.schema';
import { CustomerCreateWithoutCompanyInputObjectSchema } from './CustomerCreateWithoutCompanyInput.schema';
import { CustomerUncheckedCreateWithoutCompanyInputObjectSchema } from './CustomerUncheckedCreateWithoutCompanyInput.schema'

export const CustomerCreateOrConnectWithoutCompanyInputObjectSchema: z.ZodType<Prisma.CustomerCreateOrConnectWithoutCompanyInput, Prisma.CustomerCreateOrConnectWithoutCompanyInput> = z.object({
  where: z.lazy(() => CustomerWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => CustomerCreateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutCompanyInputObjectSchema)])
}).strict();
export const CustomerCreateOrConnectWithoutCompanyInputObjectZodSchema = z.object({
  where: z.lazy(() => CustomerWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => CustomerCreateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutCompanyInputObjectSchema)])
}).strict();
