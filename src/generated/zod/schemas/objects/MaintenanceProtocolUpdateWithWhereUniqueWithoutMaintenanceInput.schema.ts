import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolUpdateWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolUpdateWithoutMaintenanceInput.schema';
import { MaintenanceProtocolUncheckedUpdateWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateWithoutMaintenanceInput.schema'

export const MaintenanceProtocolUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpdateWithWhereUniqueWithoutMaintenanceInput, Prisma.MaintenanceProtocolUpdateWithWhereUniqueWithoutMaintenanceInput> = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutMaintenanceInputObjectSchema)])
}).strict();
export const MaintenanceProtocolUpdateWithWhereUniqueWithoutMaintenanceInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutMaintenanceInputObjectSchema)])
}).strict();
