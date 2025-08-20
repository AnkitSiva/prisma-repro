import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentWhereInputObjectSchema } from './EquipmentWhereInput.schema';
import { EquipmentUpdateWithoutMaintenanceTypesInputObjectSchema } from './EquipmentUpdateWithoutMaintenanceTypesInput.schema';
import { EquipmentUncheckedUpdateWithoutMaintenanceTypesInputObjectSchema } from './EquipmentUncheckedUpdateWithoutMaintenanceTypesInput.schema'

export const EquipmentUpdateToOneWithWhereWithoutMaintenanceTypesInputObjectSchema: z.ZodType<Prisma.EquipmentUpdateToOneWithWhereWithoutMaintenanceTypesInput, Prisma.EquipmentUpdateToOneWithWhereWithoutMaintenanceTypesInput> = z.object({
  where: z.lazy(() => EquipmentWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => EquipmentUpdateWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutMaintenanceTypesInputObjectSchema)])
}).strict();
export const EquipmentUpdateToOneWithWhereWithoutMaintenanceTypesInputObjectZodSchema = z.object({
  where: z.lazy(() => EquipmentWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => EquipmentUpdateWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutMaintenanceTypesInputObjectSchema)])
}).strict();
