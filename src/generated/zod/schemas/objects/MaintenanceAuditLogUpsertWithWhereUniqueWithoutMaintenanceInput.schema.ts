import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './MaintenanceAuditLogWhereUniqueInput.schema';
import { MaintenanceAuditLogUpdateWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogUpdateWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogUncheckedUpdateWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogUncheckedUpdateWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogCreateWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInput.schema'

export const MaintenanceAuditLogUpsertWithWhereUniqueWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogUpsertWithWhereUniqueWithoutMaintenanceInput, Prisma.MaintenanceAuditLogUpsertWithWhereUniqueWithoutMaintenanceInput> = z.object({
  where: z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAuditLogUpdateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedUpdateWithoutMaintenanceInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema)])
}).strict();
export const MaintenanceAuditLogUpsertWithWhereUniqueWithoutMaintenanceInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => MaintenanceAuditLogUpdateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedUpdateWithoutMaintenanceInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema)])
}).strict();
