import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserUpdateWithoutMaintenanceAuditLogsInputObjectSchema } from './UserUpdateWithoutMaintenanceAuditLogsInput.schema';
import { UserUncheckedUpdateWithoutMaintenanceAuditLogsInputObjectSchema } from './UserUncheckedUpdateWithoutMaintenanceAuditLogsInput.schema';
import { UserCreateWithoutMaintenanceAuditLogsInputObjectSchema } from './UserCreateWithoutMaintenanceAuditLogsInput.schema';
import { UserUncheckedCreateWithoutMaintenanceAuditLogsInputObjectSchema } from './UserUncheckedCreateWithoutMaintenanceAuditLogsInput.schema';
import { UserWhereInputObjectSchema } from './UserWhereInput.schema'

export const UserUpsertWithoutMaintenanceAuditLogsInputObjectSchema: z.ZodType<Prisma.UserUpsertWithoutMaintenanceAuditLogsInput, Prisma.UserUpsertWithoutMaintenanceAuditLogsInput> = z.object({
  update: z.union([z.lazy(() => UserUpdateWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutMaintenanceAuditLogsInputObjectSchema)]),
  create: z.union([z.lazy(() => UserCreateWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutMaintenanceAuditLogsInputObjectSchema)]),
  where: z.lazy(() => UserWhereInputObjectSchema).optional()
}).strict();
export const UserUpsertWithoutMaintenanceAuditLogsInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => UserUpdateWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutMaintenanceAuditLogsInputObjectSchema)]),
  create: z.union([z.lazy(() => UserCreateWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutMaintenanceAuditLogsInputObjectSchema)]),
  where: z.lazy(() => UserWhereInputObjectSchema).optional()
}).strict();
