import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceWhereInputObjectSchema } from './MaintenanceWhereInput.schema';
import { MaintenanceUpdateWithoutAuditLogsInputObjectSchema } from './MaintenanceUpdateWithoutAuditLogsInput.schema';
import { MaintenanceUncheckedUpdateWithoutAuditLogsInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutAuditLogsInput.schema'

export const MaintenanceUpdateToOneWithWhereWithoutAuditLogsInputObjectSchema: z.ZodType<Prisma.MaintenanceUpdateToOneWithWhereWithoutAuditLogsInput, Prisma.MaintenanceUpdateToOneWithWhereWithoutAuditLogsInput> = z.object({
  where: z.lazy(() => MaintenanceWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceUpdateWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutAuditLogsInputObjectSchema)])
}).strict();
export const MaintenanceUpdateToOneWithWhereWithoutAuditLogsInputObjectZodSchema = z.object({
  where: z.lazy(() => MaintenanceWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => MaintenanceUpdateWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutAuditLogsInputObjectSchema)])
}).strict();
