import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserCreateWithoutMaintenanceAuditLogsInputObjectSchema } from './UserCreateWithoutMaintenanceAuditLogsInput.schema';
import { UserUncheckedCreateWithoutMaintenanceAuditLogsInputObjectSchema } from './UserUncheckedCreateWithoutMaintenanceAuditLogsInput.schema';
import { UserCreateOrConnectWithoutMaintenanceAuditLogsInputObjectSchema } from './UserCreateOrConnectWithoutMaintenanceAuditLogsInput.schema';
import { UserUpsertWithoutMaintenanceAuditLogsInputObjectSchema } from './UserUpsertWithoutMaintenanceAuditLogsInput.schema';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';
import { UserUpdateToOneWithWhereWithoutMaintenanceAuditLogsInputObjectSchema } from './UserUpdateToOneWithWhereWithoutMaintenanceAuditLogsInput.schema';
import { UserUpdateWithoutMaintenanceAuditLogsInputObjectSchema } from './UserUpdateWithoutMaintenanceAuditLogsInput.schema';
import { UserUncheckedUpdateWithoutMaintenanceAuditLogsInputObjectSchema } from './UserUncheckedUpdateWithoutMaintenanceAuditLogsInput.schema'

export const UserUpdateOneRequiredWithoutMaintenanceAuditLogsNestedInputObjectSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutMaintenanceAuditLogsNestedInput, Prisma.UserUpdateOneRequiredWithoutMaintenanceAuditLogsNestedInput> = z.object({
  create: z.union([z.lazy(() => UserCreateWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutMaintenanceAuditLogsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutMaintenanceAuditLogsInputObjectSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutMaintenanceAuditLogsInputObjectSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => UserUpdateToOneWithWhereWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUpdateWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutMaintenanceAuditLogsInputObjectSchema)]).optional()
}).strict();
export const UserUpdateOneRequiredWithoutMaintenanceAuditLogsNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => UserCreateWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutMaintenanceAuditLogsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutMaintenanceAuditLogsInputObjectSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutMaintenanceAuditLogsInputObjectSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => UserUpdateToOneWithWhereWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUpdateWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutMaintenanceAuditLogsInputObjectSchema)]).optional()
}).strict();
