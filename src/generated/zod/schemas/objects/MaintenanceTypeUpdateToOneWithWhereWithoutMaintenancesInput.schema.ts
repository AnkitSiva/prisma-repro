import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeWhereInputObjectSchema } from './MaintenanceTypeWhereInput.schema';
import { MaintenanceTypeUpdateWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeUpdateWithoutMaintenancesInput.schema';
import { MaintenanceTypeUncheckedUpdateWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeUncheckedUpdateWithoutMaintenancesInput.schema'

export const MaintenanceTypeUpdateToOneWithWhereWithoutMaintenancesInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUpdateToOneWithWhereWithoutMaintenancesInput, Prisma.MaintenanceTypeUpdateToOneWithWhereWithoutMaintenancesInput> = z.object({
  where: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceTypeUpdateWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutMaintenancesInputObjectSchema)])
}).strict();
export const MaintenanceTypeUpdateToOneWithWhereWithoutMaintenancesInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceTypeWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceTypeUpdateWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutMaintenancesInputObjectSchema)])
}).strict();
