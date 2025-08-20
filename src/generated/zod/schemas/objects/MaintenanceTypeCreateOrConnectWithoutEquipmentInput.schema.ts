import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './MaintenanceTypeWhereUniqueInput.schema';
import { MaintenanceTypeCreateWithoutEquipmentInputObjectSchema } from './MaintenanceTypeCreateWithoutEquipmentInput.schema';
import { MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema } from './MaintenanceTypeUncheckedCreateWithoutEquipmentInput.schema'

export const MaintenanceTypeCreateOrConnectWithoutEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeCreateOrConnectWithoutEquipmentInput, Prisma.MaintenanceTypeCreateOrConnectWithoutEquipmentInput> = z.object({
  where: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema)])
}).strict();
export const MaintenanceTypeCreateOrConnectWithoutEquipmentInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutEquipmentInputObjectSchema)])
}).strict();
