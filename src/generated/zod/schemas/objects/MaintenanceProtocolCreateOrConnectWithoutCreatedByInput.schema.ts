import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolCreateWithoutCreatedByInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutCreatedByInput.schema'

export const MaintenanceProtocolCreateOrConnectWithoutCreatedByInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateOrConnectWithoutCreatedByInput, Prisma.MaintenanceProtocolCreateOrConnectWithoutCreatedByInput> = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema)])
}).strict();
export const MaintenanceProtocolCreateOrConnectWithoutCreatedByInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema)])
}).strict();
