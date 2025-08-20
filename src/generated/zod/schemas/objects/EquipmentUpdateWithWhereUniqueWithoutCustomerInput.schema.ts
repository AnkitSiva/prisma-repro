import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentWhereUniqueInputObjectSchema } from './EquipmentWhereUniqueInput.schema';
import { EquipmentUpdateWithoutCustomerInputObjectSchema } from './EquipmentUpdateWithoutCustomerInput.schema';
import { EquipmentUncheckedUpdateWithoutCustomerInputObjectSchema } from './EquipmentUncheckedUpdateWithoutCustomerInput.schema'

export const EquipmentUpdateWithWhereUniqueWithoutCustomerInputObjectSchema: z.ZodType<Prisma.EquipmentUpdateWithWhereUniqueWithoutCustomerInput, Prisma.EquipmentUpdateWithWhereUniqueWithoutCustomerInput> = z.object({
  where: z.lazy(() => EquipmentWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => EquipmentUpdateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutCustomerInputObjectSchema)])
}).strict();
export const EquipmentUpdateWithWhereUniqueWithoutCustomerInputObjectZodSchema = z.object({
  where: z.lazy(() => EquipmentWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => EquipmentUpdateWithoutCustomerInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutCustomerInputObjectSchema)])
}).strict();
