import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceUpdateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceUpdateWithoutMaintenanceTypeInput.schema';
import { MaintenanceUncheckedUpdateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutMaintenanceTypeInput.schema'

export const MaintenanceUpdateWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceUpdateWithWhereUniqueWithoutMaintenanceTypeInput, Prisma.MaintenanceUpdateWithWhereUniqueWithoutMaintenanceTypeInput> = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceUpdateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
export const MaintenanceUpdateWithWhereUniqueWithoutMaintenanceTypeInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceUpdateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
