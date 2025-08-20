import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';
import { UserCreateWithoutMaintenanceAuditLogsInputObjectSchema } from './UserCreateWithoutMaintenanceAuditLogsInput.schema';
import { UserUncheckedCreateWithoutMaintenanceAuditLogsInputObjectSchema } from './UserUncheckedCreateWithoutMaintenanceAuditLogsInput.schema'

export const UserCreateOrConnectWithoutMaintenanceAuditLogsInputObjectSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutMaintenanceAuditLogsInput, Prisma.UserCreateOrConnectWithoutMaintenanceAuditLogsInput> = z.object({
  where: z.lazy(() => UserWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => UserCreateWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutMaintenanceAuditLogsInputObjectSchema)])
}).strict();
export const UserCreateOrConnectWithoutMaintenanceAuditLogsInputObjectZodSchema = z.object({
  where: z.lazy(() => UserWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => UserCreateWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutMaintenanceAuditLogsInputObjectSchema)])
}).strict();
