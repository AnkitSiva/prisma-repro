import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolUpdateWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUpdateWithoutCreatedByInput.schema';
import { MaintenanceProtocolUncheckedUpdateWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateWithoutCreatedByInput.schema'

export const MaintenanceProtocolUpdateWithWhereUniqueWithoutCreatedByInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpdateWithWhereUniqueWithoutCreatedByInput, Prisma.MaintenanceProtocolUpdateWithWhereUniqueWithoutCreatedByInput> = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutCreatedByInputObjectSchema)])
}).strict();
export const MaintenanceProtocolUpdateWithWhereUniqueWithoutCreatedByInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutCreatedByInputObjectSchema)])
}).strict();
