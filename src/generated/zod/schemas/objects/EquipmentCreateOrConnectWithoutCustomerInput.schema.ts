import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentWhereUniqueInputObjectSchema } from './EquipmentWhereUniqueInput.schema';
import { EquipmentCreateWithoutCustomerInputObjectSchema } from './EquipmentCreateWithoutCustomerInput.schema';
import { EquipmentUncheckedCreateWithoutCustomerInputObjectSchema } from './EquipmentUncheckedCreateWithoutCustomerInput.schema'

export const EquipmentCreateOrConnectWithoutCustomerInputObjectSchema: z.ZodType<Prisma.EquipmentCreateOrConnectWithoutCustomerInput, Prisma.EquipmentCreateOrConnectWithoutCustomerInput> = z.object({
  where: z.lazy(() => EquipmentWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => EquipmentCreateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutCustomerInputObjectSchema)])
}).strict();
export const EquipmentCreateOrConnectWithoutCustomerInputObjectZodSchema = z.object({
  where: z.lazy(() => EquipmentWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => EquipmentCreateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutCustomerInputObjectSchema)])
}).strict();
