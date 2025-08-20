import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentCreateWithoutCustomerInputObjectSchema } from './EquipmentCreateWithoutCustomerInput.schema';
import { EquipmentUncheckedCreateWithoutCustomerInputObjectSchema } from './EquipmentUncheckedCreateWithoutCustomerInput.schema';
import { EquipmentCreateOrConnectWithoutCustomerInputObjectSchema } from './EquipmentCreateOrConnectWithoutCustomerInput.schema';
import { EquipmentUpsertWithWhereUniqueWithoutCustomerInputObjectSchema } from './EquipmentUpsertWithWhereUniqueWithoutCustomerInput.schema';
import { EquipmentCreateManyCustomerInputEnvelopeObjectSchema } from './EquipmentCreateManyCustomerInputEnvelope.schema';
import { EquipmentWhereUniqueInputObjectSchema } from './EquipmentWhereUniqueInput.schema';
import { EquipmentUpdateWithWhereUniqueWithoutCustomerInputObjectSchema } from './EquipmentUpdateWithWhereUniqueWithoutCustomerInput.schema';
import { EquipmentUpdateManyWithWhereWithoutCustomerInputObjectSchema } from './EquipmentUpdateManyWithWhereWithoutCustomerInput.schema';
import { EquipmentScalarWhereInputObjectSchema } from './EquipmentScalarWhereInput.schema'

export const EquipmentUncheckedUpdateManyWithoutCustomerNestedInputObjectSchema: z.ZodType<Prisma.EquipmentUncheckedUpdateManyWithoutCustomerNestedInput, Prisma.EquipmentUncheckedUpdateManyWithoutCustomerNestedInput> = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentCreateWithoutCustomerInputObjectSchema).array(), z.lazy(() => EquipmentUncheckedCreateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutCustomerInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => EquipmentCreateOrConnectWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentCreateOrConnectWithoutCustomerInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => EquipmentUpsertWithWhereUniqueWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUpsertWithWhereUniqueWithoutCustomerInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => EquipmentCreateManyCustomerInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => EquipmentWhereUniqueInputObjectSchema), z.lazy(() => EquipmentWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => EquipmentWhereUniqueInputObjectSchema), z.lazy(() => EquipmentWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => EquipmentWhereUniqueInputObjectSchema), z.lazy(() => EquipmentWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => EquipmentWhereUniqueInputObjectSchema), z.lazy(() => EquipmentWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => EquipmentUpdateWithWhereUniqueWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUpdateWithWhereUniqueWithoutCustomerInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => EquipmentUpdateManyWithWhereWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUpdateManyWithWhereWithoutCustomerInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => EquipmentScalarWhereInputObjectSchema), z.lazy(() => EquipmentScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const EquipmentUncheckedUpdateManyWithoutCustomerNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentCreateWithoutCustomerInputObjectSchema).array(), z.lazy(() => EquipmentUncheckedCreateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutCustomerInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => EquipmentCreateOrConnectWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentCreateOrConnectWithoutCustomerInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => EquipmentUpsertWithWhereUniqueWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUpsertWithWhereUniqueWithoutCustomerInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => EquipmentCreateManyCustomerInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => EquipmentWhereUniqueInputObjectSchema), z.lazy(() => EquipmentWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => EquipmentWhereUniqueInputObjectSchema), z.lazy(() => EquipmentWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => EquipmentWhereUniqueInputObjectSchema), z.lazy(() => EquipmentWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => EquipmentWhereUniqueInputObjectSchema), z.lazy(() => EquipmentWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => EquipmentUpdateWithWhereUniqueWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUpdateWithWhereUniqueWithoutCustomerInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => EquipmentUpdateManyWithWhereWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUpdateManyWithWhereWithoutCustomerInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => EquipmentScalarWhereInputObjectSchema), z.lazy(() => EquipmentScalarWhereInputObjectSchema).array()]).optional()
}).strict();
