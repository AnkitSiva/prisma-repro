import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeCreateWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeCreateWithoutMaintenancesInput.schema';
import { MaintenanceTypeUncheckedCreateWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeUncheckedCreateWithoutMaintenancesInput.schema';
import { MaintenanceTypeCreateOrConnectWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeCreateOrConnectWithoutMaintenancesInput.schema';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './MaintenanceTypeWhereUniqueInput.schema'

export const MaintenanceTypeCreateNestedOneWithoutMaintenancesInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeCreateNestedOneWithoutMaintenancesInput, Prisma.MaintenanceTypeCreateNestedOneWithoutMaintenancesInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutMaintenancesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceTypeCreateOrConnectWithoutMaintenancesInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).optional()
}).strict();
export const MaintenanceTypeCreateNestedOneWithoutMaintenancesInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutMaintenancesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceTypeCreateOrConnectWithoutMaintenancesInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).optional()
}).strict();
