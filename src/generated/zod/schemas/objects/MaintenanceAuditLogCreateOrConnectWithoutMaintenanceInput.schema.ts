import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './MaintenanceAuditLogWhereUniqueInput.schema';
import { MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogCreateWithoutMaintenanceInput.schema';
import { MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema } from './MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInput.schema'

export const MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInput, Prisma.MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInput> = z.object({
  where: z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema)])
}).strict();
export const MaintenanceAuditLogCreateOrConnectWithoutMaintenanceInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema)])
}).strict();
