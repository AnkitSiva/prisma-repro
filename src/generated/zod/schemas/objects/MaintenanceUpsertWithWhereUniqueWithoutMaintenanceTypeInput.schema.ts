import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceUpdateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceUpdateWithoutMaintenanceTypeInput.schema';
import { MaintenanceUncheckedUpdateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutMaintenanceTypeInput.schema';
import { MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceCreateWithoutMaintenanceTypeInput.schema';
import { MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema } from './MaintenanceUncheckedCreateWithoutMaintenanceTypeInput.schema'

export const MaintenanceUpsertWithWhereUniqueWithoutMaintenanceTypeInputObjectSchema: z.ZodType<Prisma.MaintenanceUpsertWithWhereUniqueWithoutMaintenanceTypeInput, Prisma.MaintenanceUpsertWithWhereUniqueWithoutMaintenanceTypeInput> = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceUpdateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutMaintenanceTypeInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
export const MaintenanceUpsertWithWhereUniqueWithoutMaintenanceTypeInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceUpdateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutMaintenanceTypeInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutMaintenanceTypeInputObjectSchema)])
}).strict();
