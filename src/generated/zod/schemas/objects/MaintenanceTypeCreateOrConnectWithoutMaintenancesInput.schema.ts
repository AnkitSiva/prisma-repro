import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './MaintenanceTypeWhereUniqueInput.schema';
import { MaintenanceTypeCreateWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeCreateWithoutMaintenancesInput.schema';
import { MaintenanceTypeUncheckedCreateWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeUncheckedCreateWithoutMaintenancesInput.schema'

export const MaintenanceTypeCreateOrConnectWithoutMaintenancesInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeCreateOrConnectWithoutMaintenancesInput, Prisma.MaintenanceTypeCreateOrConnectWithoutMaintenancesInput> = z.object({
  where: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutMaintenancesInputObjectSchema)])
}).strict();
export const MaintenanceTypeCreateOrConnectWithoutMaintenancesInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutMaintenancesInputObjectSchema)])
}).strict();
