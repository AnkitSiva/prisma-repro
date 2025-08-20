import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentUpdateWithoutMaintenancesInputObjectSchema } from './EquipmentUpdateWithoutMaintenancesInput.schema';
import { EquipmentUncheckedUpdateWithoutMaintenancesInputObjectSchema } from './EquipmentUncheckedUpdateWithoutMaintenancesInput.schema';
import { EquipmentCreateWithoutMaintenancesInputObjectSchema } from './EquipmentCreateWithoutMaintenancesInput.schema';
import { EquipmentUncheckedCreateWithoutMaintenancesInputObjectSchema } from './EquipmentUncheckedCreateWithoutMaintenancesInput.schema';
import { EquipmentWhereInputObjectSchema } from './EquipmentWhereInput.schema'

export const EquipmentUpsertWithoutMaintenancesInputObjectSchema: z.ZodType<Prisma.EquipmentUpsertWithoutMaintenancesInput, Prisma.EquipmentUpsertWithoutMaintenancesInput> = z.object({
  update: z.union([z.lazy(() => EquipmentUpdateWithoutMaintenancesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutMaintenancesInputObjectSchema)]),
  create: z.union([z.lazy(() => EquipmentCreateWithoutMaintenancesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutMaintenancesInputObjectSchema)]),
  where: z.lazy(() => EquipmentWhereInputObjectSchema).optional()
}).strict();
export const EquipmentUpsertWithoutMaintenancesInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => EquipmentUpdateWithoutMaintenancesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutMaintenancesInputObjectSchema)]),
  create: z.union([z.lazy(() => EquipmentCreateWithoutMaintenancesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutMaintenancesInputObjectSchema)]),
  where: z.lazy(() => EquipmentWhereInputObjectSchema).optional()
}).strict();
