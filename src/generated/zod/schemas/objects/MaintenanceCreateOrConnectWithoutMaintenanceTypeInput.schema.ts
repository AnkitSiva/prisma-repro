import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceCreateWithoutMaintenanceTypeInput.schema';
import { MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceUncheckedCreateWithoutMaintenanceTypeInput.schema'

export const MaintenanceCreateOrConnectWithoutMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceCreateOrConnectWithoutMaintenanceTypeInput, Prisma.MaintenanceCreateOrConnectWithoutMaintenanceTypeInput> = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
export const MaintenanceCreateOrConnectWithoutMaintenanceTypeInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
