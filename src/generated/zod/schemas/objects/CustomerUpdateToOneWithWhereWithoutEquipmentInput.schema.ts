import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerWhereInputObjectSchema } from './CustomerWhereInput.schema';
import { CustomerUpdateWithoutEquipmentInputObjectSchema } from './CustomerUpdateWithoutEquipmentInput.schema';
import { CustomerUncheckedUpdateWithoutEquipmentInputObjectSchema } from './CustomerUncheckedUpdateWithoutEquipmentInput.schema'

export const CustomerUpdateToOneWithWhereWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.CustomerUpdateToOneWithWhereWithoutEquipmentInput, Prisma.CustomerUpdateToOneWithWhereWithoutEquipmentInput> = z.object({
  where: z.lazy(() => CustomerWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => CustomerUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUncheckedUpdateWithoutEquipmentInputObjectSchema)])
}).strict();
export const CustomerUpdateToOneWithWhereWithoutEquipmentInputObjectZodSchema = z.object({
  where: z.lazy(() => CustomerWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => CustomerUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUncheckedUpdateWithoutEquipmentInputObjectSchema)])
}).strict();
