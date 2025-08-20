import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './MaintenanceAuditLogWhereUniqueInput.schema';
import { MaintenanceAuditLogUpdateWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogUpdateWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogUncheckedUpdateWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogUncheckedUpdateWithoutMaintenanceInput.schema'

export const MaintenanceAuditLogUpdateWithWhereUniqueWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogUpdateWithWhereUniqueWithoutMaintenanceInput, Prisma.MaintenanceAuditLogUpdateWithWhereUniqueWithoutMaintenanceInput> = z.object({
  where: z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAuditLogUpdateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedUpdateWithoutMaintenanceInputObjectSchema)])
}).strict();
export const MaintenanceAuditLogUpdateWithWhereUniqueWithoutMaintenanceInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => MaintenanceAuditLogUpdateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedUpdateWithoutMaintenanceInputObjectSchema)])
}).strict();
