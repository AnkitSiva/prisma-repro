import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolWhereUniqueInputObjectSchema } from './MaintenanceProtocolWhereUniqueInput.schema';
import { MaintenanceProtocolUpdateWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolUpdateWithoutMaintenanceInput.schema';
import { MaintenanceProtocolUncheckedUpdateWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolUncheckedUpdateWithoutMaintenanceInput.schema';
import { MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolCreateWithoutMaintenanceInput.schema';
import { MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceProtocolUncheckedCreateWithoutMaintenanceInput.schema'

export const MaintenanceProtocolUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceProtocolUpsertWithWhereUniqueWithoutMaintenanceInput, Prisma.MaintenanceProtocolUpsertWithWhereUniqueWithoutMaintenanceInput> = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutMaintenanceInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema)])
}).strict();
export const MaintenanceProtocolUpsertWithWhereUniqueWithoutMaintenanceInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceProtocolWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceProtocolUpdateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedUpdateWithoutMaintenanceInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceProtocolCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolUncheckedCreateWithoutMaintenanceInputObjectSchema)])
}).strict();
