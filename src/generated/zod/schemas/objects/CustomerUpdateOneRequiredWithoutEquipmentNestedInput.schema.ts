import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerCreateWithoutEquipmentInputObjectSchema } from './CustomerCreateWithoutEquipmentInput.schema';
import { CustomerUncheckedCreateWithoutEquipmentInputObjectSchema } from './CustomerUncheckedCreateWithoutEquipmentInput.schema';
import { CustomerCreateOrConnectWithoutEquipmentInputObjectSchema } from './CustomerCreateOrConnectWithoutEquipmentInput.schema';
import { CustomerUpsertWithoutEquipmentInputObjectSchema } from './CustomerUpsertWithoutEquipmentInput.schema';
import { CustomerWhereUniqueInputObjectSchema } from './CustomerWhereUniqueInput.schema';
import { CustomerUpdateToOneWithWhereWithoutEquipmentInputObjectSchema } from './CustomerUpdateToOneWithWhereWithoutEquipmentInput.schema';
import { CustomerUpdateWithoutEquipmentInputObjectSchema } from './CustomerUpdateWithoutEquipmentInput.schema';
import { CustomerUncheckedUpdateWithoutEquipmentInputObjectSchema } from './CustomerUncheckedUpdateWithoutEquipmentInput.schema'

export const CustomerUpdateOneRequiredWithoutEquipmentNestedInputObjectSchema: z.ZodType<Prisma.CustomerUpdateOneRequiredWithoutEquipmentNestedInput, Prisma.CustomerUpdateOneRequiredWithoutEquipmentNestedInput> = z.object({
  create: z.union([z.lazy(() => CustomerCreateWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutEquipmentInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CustomerCreateOrConnectWithoutEquipmentInputObjectSchema).optional(),
  upsert: z.lazy(() => CustomerUpsertWithoutEquipmentInputObjectSchema).optional(),
  connect: z.lazy(() => CustomerWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => CustomerUpdateToOneWithWhereWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUncheckedUpdateWithoutEquipmentInputObjectSchema)]).optional()
}).strict();
export const CustomerUpdateOneRequiredWithoutEquipmentNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => CustomerCreateWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUncheckedCreateWithoutEquipmentInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CustomerCreateOrConnectWithoutEquipmentInputObjectSchema).optional(),
  upsert: z.lazy(() => CustomerUpsertWithoutEquipmentInputObjectSchema).optional(),
  connect: z.lazy(() => CustomerWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => CustomerUpdateToOneWithWhereWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => CustomerUncheckedUpdateWithoutEquipmentInputObjectSchema)]).optional()
}).strict();
