import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerCreateWithoutCompanyInputObjectSchema } from './CustomerCreateWithoutCompanyInput.schema';
import { CustomerUncheckedCreateWithoutCompanyInputObjectSchema } from './CustomerUncheckedCreateWithoutCompanyInput.schema';
import { CustomerCreateOrConnectWithoutCompanyInputObjectSchema } from './CustomerCreateOrConnectWithoutCompanyInput.schema';
import { CustomerCreateManyCompanyInputEnvelopeObjectSchema } from './CustomerCreateManyCompanyInputEnvelope.schema';
import { CustomerWhereUniqueInputObjectSchema } from './CustomerWhereUniqueInput.schema'

export const CustomerUncheckedCreateNestedManyWithoutCompanyInputObjectSchema: z.ZodType<Prisma.CustomerUncheckedCreateNestedManyWithoutCompanyInput, Prisma.CustomerUncheckedCreateNestedManyWithoutCompanyInput> = z.object({
  create: z.union([z.lazy(() => CustomerCreateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerCreateWithoutCompanyInputObjectSchema).array(), z.lazy(() => CustomerUncheckedCreateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutCompanyInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CustomerCreateOrConnectWithoutCompanyInputObjectSchema), z.lazy(() => CustomerCreateOrConnectWithoutCompanyInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => CustomerCreateManyCompanyInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => CustomerWhereUniqueInputObjectSchema), z.lazy(() => CustomerWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const CustomerUncheckedCreateNestedManyWithoutCompanyInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => CustomerCreateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerCreateWithoutCompanyInputObjectSchema).array(), z.lazy(() => CustomerUncheckedCreateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutCompanyInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CustomerCreateOrConnectWithoutCompanyInputObjectSchema), z.lazy(() => CustomerCreateOrConnectWithoutCompanyInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => CustomerCreateManyCompanyInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => CustomerWhereUniqueInputObjectSchema), z.lazy(() => CustomerWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
