import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateWithoutAuditLogsInputObjectSchema } from './MaintenanceCreateWithoutAuditLogsInput.schema';
import { MaintenanceUncheckedCreateWithoutAuditLogsInputObjectSchema } from './MaintenanceUncheckedCreateWithoutAuditLogsInput.schema';
import { MaintenanceCreateOrConnectWithoutAuditLogsInputObjectSchema } from './MaintenanceCreateOrConnectWithoutAuditLogsInput.schema';
import { MaintenanceUpsertWithoutAuditLogsInputObjectSchema } from './MaintenanceUpsertWithoutAuditLogsInput.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema';
import { MaintenanceUpdateToOneWithWhereWithoutAuditLogsInputObjectSchema } from './MaintenanceUpdateToOneWithWhereWithoutAuditLogsInput.schema';
import { MaintenanceUpdateWithoutAuditLogsInputObjectSchema } from './MaintenanceUpdateWithoutAuditLogsInput.schema';
import { MaintenanceUncheckedUpdateWithoutAuditLogsInputObjectSchema } from './MaintenanceUncheckedUpdateWithoutAuditLogsInput.schema'

export const MaintenanceUpdateOneRequiredWithoutAuditLogsNestedInputObjectSchema: z.ZodType<Prisma.MaintenanceUpdateOneRequiredWithoutAuditLogsNestedInput, Prisma.MaintenanceUpdateOneRequiredWithoutAuditLogsNestedInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAuditLogsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceCreateOrConnectWithoutAuditLogsInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceUpsertWithoutAuditLogsInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceUpdateToOneWithWhereWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUpdateWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutAuditLogsInputObjectSchema)]).optional()
}).strict();
export const MaintenanceUpdateOneRequiredWithoutAuditLogsNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAuditLogsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceCreateOrConnectWithoutAuditLogsInputObjectSchema).optional(),
  upsert: z.lazy(() => MaintenanceUpsertWithoutAuditLogsInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => MaintenanceUpdateToOneWithWhereWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUpdateWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUncheckedUpdateWithoutAuditLogsInputObjectSchema)]).optional()
}).strict();
