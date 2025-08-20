import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceCreateWithoutAssignedToInputObjectSchema } from './MaintenanceCreateWithoutAssignedToInput.schema';
import { MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema } from './MaintenanceUncheckedCreateWithoutAssignedToInput.schema'

export const MaintenanceCreateOrConnectWithoutAssignedToInputObjectSchema: z.ZodType<Prisma.MaintenanceCreateOrConnectWithoutAssignedToInput, Prisma.MaintenanceCreateOrConnectWithoutAssignedToInput> = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema)])
}).strict();
export const MaintenanceCreateOrConnectWithoutAssignedToInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAssignedToInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAssignedToInputObjectSchema)])
}).strict();
