import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogWhereUniqueInputObjectSchema } from './MaintenanceAuditLogWhereUniqueInput.schema';
import { MaintenanceAuditLogCreateWithoutUserInputObjectSchema } from './MaintenanceAuditLogCreateWithoutUserInput.schema';
import { MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema } from './MaintenanceAuditLogUncheckedCreateWithoutUserInput.schema'

export const MaintenanceAuditLogCreateOrConnectWithoutUserInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogCreateOrConnectWithoutUserInput, Prisma.MaintenanceAuditLogCreateOrConnectWithoutUserInput> = z.object({
  where: z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema)])
}).strict();
export const MaintenanceAuditLogCreateOrConnectWithoutUserInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceAuditLogWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceAuditLogCreateWithoutUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogUncheckedCreateWithoutUserInputObjectSchema)])
}).strict();
