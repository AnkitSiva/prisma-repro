import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentCreateWithoutCustomerInputObjectSchema } from './EquipmentCreateWithoutCustomerInput.schema';
import { EquipmentUncheckedCreateWithoutCustomerInputObjectSchema } from './EquipmentUncheckedCreateWithoutCustomerInput.schema';
import { EquipmentCreateOrConnectWithoutCustomerInputObjectSchema } from './EquipmentCreateOrConnectWithoutCustomerInput.schema';
import { EquipmentCreateManyCustomerInputEnvelopeObjectSchema } from './EquipmentCreateManyCustomerInputEnvelope.schema';
import { EquipmentWhereUniqueInputObjectSchema } from './EquipmentWhereUniqueInput.schema'

export const EquipmentUncheckedCreateNestedManyWithoutCustomerInputObjectSchema: z.ZodType<Prisma.EquipmentUncheckedCreateNestedManyWithoutCustomerInput, Prisma.EquipmentUncheckedCreateNestedManyWithoutCustomerInput> = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentCreateWithoutCustomerInputObjectSchema).array(), z.lazy(() => EquipmentUncheckedCreateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutCustomerInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => EquipmentCreateOrConnectWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentCreateOrConnectWithoutCustomerInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => EquipmentCreateManyCustomerInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => EquipmentWhereUniqueInputObjectSchema), z.lazy(() => EquipmentWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const EquipmentUncheckedCreateNestedManyWithoutCustomerInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentCreateWithoutCustomerInputObjectSchema).array(), z.lazy(() => EquipmentUncheckedCreateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutCustomerInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => EquipmentCreateOrConnectWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentCreateOrConnectWithoutCustomerInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => EquipmentCreateManyCustomerInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => EquipmentWhereUniqueInputObjectSchema), z.lazy(() => EquipmentWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
