import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceCreateWithoutEquipmentInputObjectSchema } from './MaintenanceCreateWithoutEquipmentInput.schema';
import { MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema } from './MaintenanceUncheckedCreateWithoutEquipmentInput.schema'

export const MaintenanceCreateOrConnectWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceCreateOrConnectWithoutEquipmentInput, Prisma.MaintenanceCreateOrConnectWithoutEquipmentInput> = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema)])
}).strict();
export const MaintenanceCreateOrConnectWithoutEquipmentInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutEquipmentInputObjectSchema)])
}).strict();
