import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentWhereUniqueInputObjectSchema } from './EquipmentWhereUniqueInput.schema';
import { EquipmentCreateWithoutMaintenanceTypesInputObjectSchema } from './EquipmentCreateWithoutMaintenanceTypesInput.schema';
import { EquipmentUncheckedCreateWithoutMaintenanceTypesInputObjectSchema } from './EquipmentUncheckedCreateWithoutMaintenanceTypesInput.schema'

export const EquipmentCreateOrConnectWithoutMaintenanceTypesInputObjectSchema: z.ZodType<Prisma.EquipmentCreateOrConnectWithoutMaintenanceTypesInput, Prisma.EquipmentCreateOrConnectWithoutMaintenanceTypesInput> = z.object({
  where: z.lazy(() => EquipmentWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => EquipmentCreateWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutMaintenanceTypesInputObjectSchema)])
}).strict();
export const EquipmentCreateOrConnectWithoutMaintenanceTypesInputObjectZodSchema = z.object({
  where: z.lazy(() => EquipmentWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => EquipmentCreateWithoutMaintenanceTypesInputObjectSchema), z.lazy(() => EquipmentUncheckedCreateWithoutMaintenanceTypesInputObjectSchema)])
}).strict();
