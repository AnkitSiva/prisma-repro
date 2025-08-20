import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceUpdateWithoutAuditLogsInputObjectSchema } from './MaintenanceUpdateWithoutAuditLogsInput.schema';
import { MaintenanceUncheckedUpdateWithoutAuditLogsInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutAuditLogsInput.schema';
import { MaintenanceCreateWithoutAuditLogsInputObjectSchema } from './MaintenanceCreateWithoutAuditLogsInput.schema';
import { MaintenanceUncheckedCreateWithoutAuditLogsInputObjectSchema } from './MaintenanceUncheckedCreateWithoutAuditLogsInput.schema';
import { MaintenanceWhereInputObjectSchema } from './MaintenanceWhereInput.schema'

export const MaintenanceUpsertWithoutAuditLogsInputObjectSchema: z.ZodType<Prisma.MaintenanceUpsertWithoutAuditLogsInput, Prisma.MaintenanceUpsertWithoutAuditLogsInput> = z.object({
  update: z.union([z.lazy(() => MaintenanceUpdateWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutAuditLogsInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAuditLogsInputObjectSchema)]),
  where: z.lazy(() => MaintenanceWhereInputObjectSchema).optional()
}).strict();
export const MaintenanceUpsertWithoutAuditLogsInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => MaintenanceUpdateWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutAuditLogsInputObjectSchema)]),
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAuditLogsInputObjectSchema)]),
  where: z.lazy(() => MaintenanceWhereInputObjectSchema).optional()
}).strict();
