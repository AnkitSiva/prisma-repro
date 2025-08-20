import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentWhereUniqueInputObjectSchema } from './EquipmentWhereUniqueInput.schema';
import { EquipmentUpdateWithoutCustomerInputObjectSchema } from './EquipmentUpdateWithoutCustomerInput.schema';
import { EquipmentUncheckedUpdateWithoutCustomerInputObjectSchema } from './EquipmentUncheckedUpdateWithoutCustomerInput.schema';
import { EquipmentCreateWithoutCustomerInputObjectSchema } from './EquipmentCreateWithoutCustomerInput.schema';
import { EquipmentUncheckedCreateWithoutCustomerInputObjectSchema } from './EquipmentUncheckedCreateWithoutCustomerInput.schema'

export const EquipmentUpsertWithWhereUniqueWithoutCustomerInputObjectSchema: z.ZodType<Prisma.EquipmentUpsertWithWhereUniqueWithoutCustomerInput, Prisma.EquipmentUpsertWithWhereUniqueWithoutCustomerInput> = z.object({
  where: z.lazy(() => EquipmentWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => EquipmentUpdateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutCustomerInputObjectSchema)]),
  create: z.union([z.lazy(() => EquipmentCreateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutCustomerInputObjectSchema)])
}).strict();
export const EquipmentUpsertWithWhereUniqueWithoutCustomerInputObjectZodSchema = z.object({
  where: z.lazy(() => EquipmentWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => EquipmentUpdateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutCustomerInputObjectSchema)]),
  create: z.union([z.lazy(() => EquipmentCreateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutCustomerInputObjectSchema)])
}).strict();
