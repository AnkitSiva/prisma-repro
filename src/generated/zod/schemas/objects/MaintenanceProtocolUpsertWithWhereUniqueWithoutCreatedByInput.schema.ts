import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolUpdateWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUpdateWithoutCreatedByInput.schema';
import { MaintenanceProtocolUncheckedUpdateWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateWithoutCreatedByInput.schema';
import { MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolCreateWithoutCreatedByInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutCreatedByInput.schema'

export const MaintenanceProtocolUpsertWithWhereUniqueWithoutCreatedByInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpsertWithWhereUniqueWithoutCreatedByInput, Prisma.MaintenanceProtocolUpsertWithWhereUniqueWithoutCreatedByInput> = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutCreatedByInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema)])
}).strict();
export const MaintenanceProtocolUpsertWithWhereUniqueWithoutCreatedByInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutCreatedByInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutCreatedByInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutCreatedByInputObjectSchema)])
}).strict();
