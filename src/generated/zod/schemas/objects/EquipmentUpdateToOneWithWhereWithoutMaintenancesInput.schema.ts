import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentWhereInputObjectSchema } from './EquipmentWhereInput.schema';
import { EquipmentUpdateWithoutMaintenancesInputObjectSchema } from './EquipmentUpdateWithoutMaintenancesInput.schema';
import { EquipmentUncheckedUpdateWithoutMaintenancesInputObjectSchema } from './EquipmentUncheckedUpdateWithoutMaintenancesInput.schema'

export const EquipmentUpdateToOneWithWhereWithoutMaintenancesInputObjectSchema: z.ZodType<Prisma.EquipmentUpdateToOneWithWhereWithoutMaintenancesInput, Prisma.EquipmentUpdateToOneWithWhereWithoutMaintenancesInput> = z.object({
  where: z.lazy(() => EquipmentWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => EquipmentUpdateWithoutMaintenancesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutMaintenancesInputObjectSchema)])
}).strict();
export const EquipmentUpdateToOneWithWhereWithoutMaintenancesInputObjectZodSchema = z.object({
  where: z.lazy(() => EquipmentWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => EquipmentUpdateWithoutMaintenancesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutMaintenancesInputObjectSchema)])
}).strict();
