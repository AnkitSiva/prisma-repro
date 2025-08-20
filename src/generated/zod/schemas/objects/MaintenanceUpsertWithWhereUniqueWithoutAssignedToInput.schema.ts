import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceUpdateWithoutAssignedToInputObjectSchema } from './MaintenanceUpdateWithoutAssignedToInput.schema';
import { MaintenanceUncheckedUpdateWithoutAssignedToInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutAssignedToInput.schema';
import { MaintenanceCreateWithoutAssignedToInputObjectSchema } from './MaintenanceCreateWithoutAssignedToInput.schema';
import { MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema } from './MaintenanceUncheckedCreateWithoutAssignedToInput.schema'

export const MaintenanceUpsertWithWhereUniqueWithoutAssignedToInputObjectSchema: z.ZodType<Prisma.MaintenanceUpsertWithWhereUniqueWithoutAssignedToInput, Prisma.MaintenanceUpsertWithWhereUniqueWithoutAssignedToInput> = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceUpdateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutAssignedToInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema)])
}).strict();
export const MaintenanceUpsertWithWhereUniqueWithoutAssignedToInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceUpdateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutAssignedToInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema)])
}).strict();
