import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeUpdateWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeUpdateWithoutMaintenancesInput.schema';
import { MaintenanceTypeUncheckedUpdateWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeUncheckedUpdateWithoutMaintenancesInput.schema';
import { MaintenanceTypeCreateWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeCreateWithoutMaintenancesInput.schema';
import { MaintenanceTypeUncheckedCreateWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeUncheckedCreateWithoutMaintenancesInput.schema';
import { MaintenanceTypeWhereInputObjectSchema } from './MaintenanceTypeWhereInput.schema'

export const MaintenanceTypeUpsertWithoutMaintenancesInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUpsertWithoutMaintenancesInput, Prisma.MaintenanceTypeUpsertWithoutMaintenancesInput> = z.object({
  update: z.union([z.lazy(() => MaintenanceTypeUpdateWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutMaintenancesInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutMaintenancesInputObjectSchema)]),
  where: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeUpsertWithoutMaintenancesInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => MaintenanceTypeUpdateWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutMaintenancesInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutMaintenancesInputObjectSchema)]),
  where: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional()
}).strict();
