import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './MaintenanceTypeWhereUniqueInput.schema';
import { MaintenanceTypeUpdateWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUpdateWithoutEquipmentInput.schema';
import { MaintenanceTypeUncheckedUpdateWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUncheckedUpdateWithoutEquipmentInput.schema';
import { MaintenanceTypeCreateWithoutEquipmentInputObjectSchema } from './MaintenanceTypeCreateWithoutEquipmentInput.schema';
import { MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUncheckedCreateWithoutEquipmentInput.schema'

export const MaintenanceTypeUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUpsertWithWhereUniqueWithoutEquipmentInput, Prisma.MaintenanceTypeUpsertWithWhereUniqueWithoutEquipmentInput> = z.object({
  where: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceTypeUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutEquipmentInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema)])
}).strict();
export const MaintenanceTypeUpsertWithWhereUniqueWithoutEquipmentInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceTypeUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutEquipmentInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema)])
}).strict();
