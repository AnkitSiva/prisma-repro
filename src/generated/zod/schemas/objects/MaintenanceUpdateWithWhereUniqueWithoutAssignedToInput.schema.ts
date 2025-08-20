import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceUpdateWithoutAssignedToInputObjectSchema } from './MaintenanceUpdateWithoutAssignedToInput.schema';
import { MaintenanceUncheckedUpdateWithoutAssignedToInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutAssignedToInput.schema'

export const MaintenanceUpdateWithWhereUniqueWithoutAssignedToInputObjectSchema: z.ZodType<Prisma.MaintenanceUpdateWithWhereUniqueWithoutAssignedToInput, Prisma.MaintenanceUpdateWithWhereUniqueWithoutAssignedToInput> = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceUpdateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutAssignedToInputObjectSchema)])
}).strict();
export const MaintenanceUpdateWithWhereUniqueWithoutAssignedToInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceUpdateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutAssignedToInputObjectSchema)])
}).strict();
