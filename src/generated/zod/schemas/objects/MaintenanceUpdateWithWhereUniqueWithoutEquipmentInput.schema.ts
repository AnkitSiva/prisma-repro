import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceUpdateWithoutEquipmentInputObjectSchema } from './MaintenanceUpdateWithoutEquipmentInput.schema';
import { MaintenanceUncheckedUpdateWithoutEquipmentInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutEquipmentInput.schema'

export const MaintenanceUpdateWithWhereUniqueWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceUpdateWithWhereUniqueWithoutEquipmentInput, Prisma.MaintenanceUpdateWithWhereUniqueWithoutEquipmentInput> = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutEquipmentInputObjectSchema)])
}).strict();
export const MaintenanceUpdateWithWhereUniqueWithoutEquipmentInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutEquipmentInputObjectSchema)])
}).strict();
