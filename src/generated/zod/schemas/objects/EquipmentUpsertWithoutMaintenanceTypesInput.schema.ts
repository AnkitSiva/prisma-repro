import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentUpdateWithoutMaintenanceTypesInputObjectSchema } from './EquipmentUpdateWithoutMaintenanceTypesInput.schema';
import { EquipmentUncheckedUpdateWithoutMaintenanceTypesInputObjectSchema } from './EquipmentUncheckedUpdateWithoutMaintenanceTypesInput.schema';
import { EquipmentCreateWithoutMaintenanceTypesInputObjectSchema } from './EquipmentCreateWithoutMaintenanceTypesInput.schema';
import { EquipmentUncheckedCreateWithoutMaintenanceTypesInputObjectSchema } from './EquipmentUncheckedCreateWithoutMaintenanceTypesInput.schema';
import { EquipmentWhereInputObjectSchema } from './EquipmentWhereInput.schema'

export const EquipmentUpsertWithoutMaintenanceTypesInputObjectSchema: z.ZodType<Prisma.EquipmentUpsertWithoutMaintenanceTypesInput, Prisma.EquipmentUpsertWithoutMaintenanceTypesInput> = z.object({
  update: z.union([z.lazy(() => EquipmentUpdateWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutMaintenanceTypesInputObjectSchema)]),
  create: z.union([z.lazy(() => EquipmentCreateWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutMaintenanceTypesInputObjectSchema)]),
  where: z.lazy(() => EquipmentWhereInputObjectSchema).optional()
}).strict();
export const EquipmentUpsertWithoutMaintenanceTypesInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => EquipmentUpdateWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUncheckedUpdateWithoutMaintenanceTypesInputObjectSchema)]),
  create: z.union([z.lazy(() => EquipmentCreateWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutMaintenanceTypesInputObjectSchema)]),
  where: z.lazy(() => EquipmentWhereInputObjectSchema).optional()
}).strict();
