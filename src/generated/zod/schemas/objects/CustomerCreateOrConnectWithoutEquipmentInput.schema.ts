import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerWhereUniqueInputObjectSchema } from './CustomerWhereUniqueInput.schema';
import { CustomerCreateWithoutEquipmentInputObjectSchema } from './CustomerCreateWithoutEquipmentInput.schema';
import { CustomerUncheckedCreateWithoutEquipmentInputObjectSchema } from './CustomerUncheckedCreateWithoutEquipmentInput.schema'

export const CustomerCreateOrConnectWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.CustomerCreateOrConnectWithoutEquipmentInput, Prisma.CustomerCreateOrConnectWithoutEquipmentInput> = z.object({
  where: z.lazy(() => CustomerWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => CustomerCreateWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutEquipmentInputObjectSchema)])
}).strict();
export const CustomerCreateOrConnectWithoutEquipmentInputObjectZodSchema = z.object({
  where: z.lazy(() => CustomerWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => CustomerCreateWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutEquipmentInputObjectSchema)])
}).strict();
