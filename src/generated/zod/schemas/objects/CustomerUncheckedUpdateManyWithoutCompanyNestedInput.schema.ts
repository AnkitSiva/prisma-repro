import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerCreateWithoutCompanyInputObjectSchema } from './CustomerCreateWithoutCompanyInput.schema';
import { CustomerUncheckedCreateWithoutCompanyInputObjectSchema } from './CustomerUncheckedCreateWithoutCompanyInput.schema';
import { CustomerCreateOrConnectWithoutCompanyInputObjectSchema } from './CustomerCreateOrConnectWithoutCompanyInput.schema';
import { CustomerUpsertWithWhereUniqueWithoutCompanyInputObjectSchema } from './CustomerUpsertWithWhereUniqueWithoutCompanyInput.schema';
import { CustomerCreateManyCompanyInputEnvelopeObjectSchema } from './CustomerCreateManyCompanyInputEnvelope.schema';
import { CustomerWhereUniqueInputObjectSchema } from './CustomerWhereUniqueInput.schema';
import { CustomerUpdateWithWhereUniqueWithoutCompanyInputObjectSchema } from './CustomerUpdateWithWhereUniqueWithoutCompanyInput.schema';
import { CustomerUpdateManyWithWhereWithoutCompanyInputObjectSchema } from './CustomerUpdateManyWithWhereWithoutCompanyInput.schema';
import { CustomerScalarWhereInputObjectSchema } from './CustomerScalarWhereInput.schema'

export const CustomerUncheckedUpdateManyWithoutCompanyNestedInputObjectSchema: z.ZodType<Prisma.CustomerUncheckedUpdateManyWithoutCompanyNestedInput, Prisma.CustomerUncheckedUpdateManyWithoutCompanyNestedInput> = z.object({
  create: z.union([z.lazy(() => CustomerCreateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerCreateWithoutCompanyInputObjectSchema).array(), z.lazy(() => CustomerUncheckedCreateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutCompanyInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CustomerCreateOrConnectWithoutCompanyInputObjectSchema), z.lazy(() => CustomerCreateOrConnectWithoutCompanyInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => CustomerUpsertWithWhereUniqueWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUpsertWithWhereUniqueWithoutCompanyInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => CustomerCreateManyCompanyInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => CustomerWhereUniqueInputObjectSchema), z.lazy(() => CustomerWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => CustomerWhereUniqueInputObjectSchema), z.lazy(() => CustomerWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => CustomerWhereUniqueInputObjectSchema), z.lazy(() => CustomerWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => CustomerWhereUniqueInputObjectSchema), z.lazy(() => CustomerWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => CustomerUpdateWithWhereUniqueWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUpdateWithWhereUniqueWithoutCompanyInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => CustomerUpdateManyWithWhereWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUpdateManyWithWhereWithoutCompanyInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => CustomerScalarWhereInputObjectSchema), z.lazy(() => CustomerScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const CustomerUncheckedUpdateManyWithoutCompanyNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => CustomerCreateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerCreateWithoutCompanyInputObjectSchema).array(), z.lazy(() => CustomerUncheckedCreateWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutCompanyInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => CustomerCreateOrConnectWithoutCompanyInputObjectSchema), z.lazy(() => CustomerCreateOrConnectWithoutCompanyInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => CustomerUpsertWithWhereUniqueWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUpsertWithWhereUniqueWithoutCompanyInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => CustomerCreateManyCompanyInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => CustomerWhereUniqueInputObjectSchema), z.lazy(() => CustomerWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => CustomerWhereUniqueInputObjectSchema), z.lazy(() => CustomerWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => CustomerWhereUniqueInputObjectSchema), z.lazy(() => CustomerWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => CustomerWhereUniqueInputObjectSchema), z.lazy(() => CustomerWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => CustomerUpdateWithWhereUniqueWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUpdateWithWhereUniqueWithoutCompanyInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => CustomerUpdateManyWithWhereWithoutCompanyInputObjectSchema), z.lazy(() => CustomerUpdateManyWithWhereWithoutCompanyInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => CustomerScalarWhereInputObjectSchema), z.lazy(() => CustomerScalarWhereInputObjectSchema).array()]).optional()
}).strict();
