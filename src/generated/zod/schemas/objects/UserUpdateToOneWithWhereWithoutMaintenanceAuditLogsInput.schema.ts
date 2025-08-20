import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserWhereInputObjectSchema } from './UserWhereInput.schema';
import { UserUpdateWithoutMaintenanceAuditLogsInputObjectSchema } from './UserUpdateWithoutMaintenanceAuditLogsInput.schema';
import { UserUncheckedUpdateWithoutMaintenanceAuditLogsInputObjectSchema } from './UserUncheckedUpdateWithoutMaintenanceAuditLogsInput.schema'

export const UserUpdateToOneWithWhereWithoutMaintenanceAuditLogsInputObjectSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutMaintenanceAuditLogsInput, Prisma.UserUpdateToOneWithWhereWithoutMaintenanceAuditLogsInput> = z.object({
  where: z.lazy(() => UserWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => UserUpdateWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutMaintenanceAuditLogsInputObjectSchema)])
}).strict();
export const UserUpdateToOneWithWhereWithoutMaintenanceAuditLogsInputObjectZodSchema = z.object({
  where: z.lazy(() => UserWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => UserUpdateWithoutMaintenanceAuditLogsInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutMaintenanceAuditLogsInputObjectSchema)])
}).strict();
