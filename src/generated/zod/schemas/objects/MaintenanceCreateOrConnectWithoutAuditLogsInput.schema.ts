import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceCreateWithoutAuditLogsInputObjectSchema } from './MaintenanceCreateWithoutAuditLogsInput.schema';
import { MaintenanceUncheckedCreateWithoutAuditLogsInputObjectSchema } from './MaintenanceUncheckedCreateWithoutAuditLogsInput.schema'

export const MaintenanceCreateOrConnectWithoutAuditLogsInputObjectSchema: z.ZodType<Prisma.MaintenanceCreateOrConnectWithoutAuditLogsInput, Prisma.MaintenanceCreateOrConnectWithoutAuditLogsInput> = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAuditLogsInputObjectSchema)])
}).strict();
export const MaintenanceCreateOrConnectWithoutAuditLogsInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAuditLogsInputObjectSchema)])
}).strict();
