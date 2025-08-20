import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeCreateWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeCreateWithoutMaintenancesInput.schema';
import { MaintenanceTypeUncheckedCreateWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeUncheckedCreateWithoutMaintenancesInput.schema';
import { MaintenanceTypeCreateOrConnectWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeCreateOrConnectWithoutMaintenancesInput.schema';
import { MaintenanceTypeUpsertWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeUpsertWithoutMaintenancesInput.schema';
import { MaintenanceTypeWhereUniqueInputObjectSchema } from './MaintenanceTypeWhereUniqueInput.schema';
import { MaintenanceTypeUpdateToOneWithWhereWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeUpdateToOneWithWhereWithoutMaintenancesInput.schema';
import { MaintenanceTypeUpdateWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeUpdateWithoutMaintenancesInput.schema';
import { MaintenanceTypeUncheckedUpdateWithoutMaintenancesInputObjectSchema } from './MaintenanceTypeUncheckedUpdateWithoutMaintenancesInput.schema'

export const MaintenanceTypeUpdateOneRequiredWithoutMaintenancesNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeUpdateOneRequiredWithoutMaintenancesNestedInput, Prisma.MaintenanceTypeUpdateOneRequiredWithoutMaintenancesNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutMaintenancesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceTypeCreateOrConnectWithoutMaintenancesInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceTypeUpsertWithoutMaintenancesInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceTypeUpdateToOneWithWhereWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUpdateWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutMaintenancesInputObjectSchema)]).optional()
}).strict();
export const MaintenanceTypeUpdateOneRequiredWithoutMaintenancesNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceTypeCreateWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedCreateWithoutMaintenancesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceTypeCreateOrConnectWithoutMaintenancesInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceTypeUpsertWithoutMaintenancesInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceTypeWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceTypeUpdateToOneWithWhereWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUpdateWithoutMaintenancesInputObjectSchema), z.lazy(() => MaintenanceTypeUncheckedUpdateWithoutMaintenancesInputObjectSchema)]).optional()
}).strict();
