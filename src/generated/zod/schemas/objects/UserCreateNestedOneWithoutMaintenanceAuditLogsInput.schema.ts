import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserCreateWithoutMaintenanceAuditLogsInputObjectSchema } from './UserCreateWithoutMaintenanceAuditLogsInput.schema';
import { UserUncheckedCreateWithoutMaintenanceAuditLogsInputObjectSchema } from './UserUncheckedCreateWithoutMaintenanceAuditLogsInput.schema';
import { UserCreateOrConnectWithoutMaintenanceAuditLogsInputObjectSchema } from './UserCreateOrConnectWithoutMaintenanceAuditLogsInput.schema';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema'

export const UserCreateNestedOneWithoutMaintenanceAuditLogsInputObjectSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutMaintenanceAuditLogsInput, Prisma.UserCreateNestedOneWithoutMaintenanceAuditLogsInput> = z.object({
  create: z.union([z.lazy(() => UserCreateWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutMaintenanceAuditLogsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutMaintenanceAuditLogsInputObjectSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputObjectSchema).optional()
}).strict();
export const UserCreateNestedOneWithoutMaintenanceAuditLogsInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => UserCreateWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutMaintenanceAuditLogsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutMaintenanceAuditLogsInputObjectSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputObjectSchema).optional()
}).strict();
