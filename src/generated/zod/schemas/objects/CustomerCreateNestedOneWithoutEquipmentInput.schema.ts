import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerCreateWithoutEquipmentInputObjectSchema } from './CustomerCreateWithoutEquipmentInput.schema';
import { CustomerUncheckedCreateWithoutEquipmentInputObjectSchema } from './CustomerUncheckedCreateWithoutEquipmentInput.schema';
import { CustomerCreateOrConnectWithoutEquipmentInputObjectSchema } from './CustomerCreateOrConnectWithoutEquipmentInput.schema';
import { CustomerWhereUniqueInputObjectSchema } from './CustomerWhereUniqueInput.schema'

export const CustomerCreateNestedOneWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.CustomerCreateNestedOneWithoutEquipmentInput, Prisma.CustomerCreateNestedOneWithoutEquipmentInput> = z.object({
  create: z.union([z.lazy(() => CustomerCreateWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutEquipmentInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CustomerCreateOrConnectWithoutEquipmentInputObjectSchema).optional(),
  connect: z.lazy(() => CustomerWhereUniqueInputObjectSchema).optional()
}).strict();
export const CustomerCreateNestedOneWithoutEquipmentInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => CustomerCreateWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutEquipmentInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CustomerCreateOrConnectWithoutEquipmentInputObjectSchema).optional(),
  connect: z.lazy(() => CustomerWhereUniqueInputObjectSchema).optional()
}).strict();
