import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateWithoutAuditLogsInputObjectSchema } from './MaintenanceCreateWithoutAuditLogsInput.schema';
import { MaintenanceUncheckedCreateWithoutAuditLogsInputObjectSchema } from './MaintenanceUncheckedCreateWithoutAuditLogsInput.schema';
import { MaintenanceCreateOrConnectWithoutAuditLogsInputObjectSchema } from './MaintenanceCreateOrConnectWithoutAuditLogsInput.schema';
import { MaintenanceWhereUniqueInputObjectSchema } from './MaintenanceWhereUniqueInput.schema'

export const MaintenanceCreateNestedOneWithoutAuditLogsInputObjectSchema: z.ZodType<Prisma.MaintenanceCreateNestedOneWithoutAuditLogsInput, Prisma.MaintenanceCreateNestedOneWithoutAuditLogsInput> = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAuditLogsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceCreateOrConnectWithoutAuditLogsInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).optional()
}).strict();
export const MaintenanceCreateNestedOneWithoutAuditLogsInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => MaintenanceCreateWithoutAuditLogsInputObjectSchema), z.lazy(() => MaintenanceUncheckedCreateWithoutAuditLogsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => MaintenanceCreateOrConnectWithoutAuditLogsInputObjectSchema).optional(),
  connect: z.lazy(() => MaintenanceWhereUniqueInputObjectSchema).optional()
}).strict();
