import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceUpdateWithoutEquipmentInputObjectSchema } from './MaintenanceUpdateWithoutEquipmentInput.schema';
import { MaintenanceUncheckedUpdateWithoutEquipmentInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutEquipmentInput.schema';
import { MaintenanceCreateWithoutEquipmentInputObjectSchema } from './MaintenanceCreateWithoutEquipmentInput.schema';
import { MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema } from './MaintenanceUncheckedCreateWithoutEquipmentInput.schema'

export const MaintenanceUpsertWithWhereUniqueWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceUpsertWithWhereUniqueWithoutEquipmentInput, Prisma.MaintenanceUpsertWithWhereUniqueWithoutEquipmentInput> = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutEquipmentInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema)])
}).strict();
export const MaintenanceUpsertWithWhereUniqueWithoutEquipmentInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceUpdateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutEquipmentInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema)])
}).strict();
