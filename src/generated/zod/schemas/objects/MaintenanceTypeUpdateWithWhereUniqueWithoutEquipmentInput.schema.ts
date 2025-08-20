import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './MaintenanceTypeWhereUniqueInput.schema';
import { MaintenanceTypeUpdateWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUpdateWithoutEquipmentInput.schema';
import { MaintenanceTypeUncheckedUpdateWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUncheckedUpdateWithoutEquipmentInput.schema'

export const MaintenanceTypeUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUpdateWithWhereUniqueWithoutEquipmentInput, Prisma.MaintenanceTypeUpdateWithWhereUniqueWithoutEquipmentInput> = z.object({
  where: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceTypeUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutEquipmentInputObjectSchema)])
}).strict();
export const MaintenanceTypeUpdateWithWhereUniqueWithoutEquipmentInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceTypeUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutEquipmentInputObjectSchema)])
}).strict();
