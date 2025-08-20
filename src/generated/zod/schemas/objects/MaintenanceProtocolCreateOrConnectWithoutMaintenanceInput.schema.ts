import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolCreateWithoutMaintenanceInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutMaintenanceInput.schema'

export const MaintenanceProtocolCreateOrConnectWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateOrConnectWithoutMaintenanceInput, Prisma.MaintenanceProtocolCreateOrConnectWithoutMaintenanceInput> = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema)])
}).strict();
export const MaintenanceProtocolCreateOrConnectWithoutMaintenanceInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema)])
}).strict();
