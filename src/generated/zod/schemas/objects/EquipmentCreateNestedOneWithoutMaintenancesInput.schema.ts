import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentCreateWithoutMaintenancesInputObjectSchema } from './EquipmentCreateWithoutMaintenancesInput.schema';
import { EquipmentUncheckedCreateWithoutMaintenancesInputObjectSchema } from './EquipmentUncheckedCreateWithoutMaintenancesInput.schema';
import { EquipmentCreateOrConnectWithoutMaintenancesInputObjectSchema } from './EquipmentCreateOrConnectWithoutMaintenancesInput.schema';
import { EquipmentWhereUniqueInputObjectSchema } from './EquipmentWhereUniqueInput.schema'

export const EquipmentCreateNestedOneWithoutMaintenancesInputObjectSchema: z.ZodType<Prisma.EquipmentCreateNestedOneWithoutMaintenancesInput, Prisma.EquipmentCreateNestedOneWithoutMaintenancesInput> = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutMaintenancesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutMaintenancesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => EquipmentCreateOrConnectWithoutMaintenancesInputObjectSchema).optional(),
  connect: z.lazy(() => EquipmentWhereUniqueInputObjectSchema).optional()
}).strict();
export const EquipmentCreateNestedOneWithoutMaintenancesInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => EquipmentCreateWithoutMaintenancesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutMaintenancesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => EquipmentCreateOrConnectWithoutMaintenancesInputObjectSchema).optional(),
  connect: z.lazy(() => EquipmentWhereUniqueInputObjectSchema).optional()
}).strict();
