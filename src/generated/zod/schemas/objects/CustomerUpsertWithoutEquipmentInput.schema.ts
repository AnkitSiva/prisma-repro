import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerUpdateWithoutEquipmentInputObjectSchema } from './CustomerUpdateWithoutEquipmentInput.schema';
import { CustomerUncheckedUpdateWithoutEquipmentInputObjectSchema } from './CustomerUncheckedUpdateWithoutEquipmentInput.schema';
import { CustomerCreateWithoutEquipmentInputObjectSchema } from './CustomerCreateWithoutEquipmentInput.schema';
import { CustomerUncheckedCreateWithoutEquipmentInputObjectSchema } from './CustomerUncheckedCreateWithoutEquipmentInput.schema';
import { CustomerWhereInputObjectSchema } from './CustomerWhereInput.schema'

export const CustomerUpsertWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.CustomerUpsertWithoutEquipmentInput, Prisma.CustomerUpsertWithoutEquipmentInput> = z.object({
  update: z.union([z.lazy(() => CustomerUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUncheckedUpdateWithoutEquipmentInputObjectSchema)]),
  create: z.union([z.lazy(() => CustomerCreateWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutEquipmentInputObjectSchema)]),
  where: z.lazy(() => CustomerWhereInputObjectSchema).optional()
}).strict();
export const CustomerUpsertWithoutEquipmentInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => CustomerUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUncheckedUpdateWithoutEquipmentInputObjectSchema)]),
  create: z.union([z.lazy(() => CustomerCreateWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutEquipmentInputObjectSchema)]),
  where: z.lazy(() => CustomerWhereInputObjectSchema).optional()
}).strict();
