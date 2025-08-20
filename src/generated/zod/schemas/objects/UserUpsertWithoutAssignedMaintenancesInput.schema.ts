import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserUpdateWithoutAssignedMaintenancesInputObjectSchema } from './UserUpdateWithoutAssignedMaintenancesInput.schema';
import { UserUncheckedUpdateWithoutAssignedMaintenancesInputObjectSchema } from './UserUncheckedUpdateWithoutAssignedMaintenancesInput.schema';
import { UserCreateWithoutAssignedMaintenancesInputObjectSchema } from './UserCreateWithoutAssignedMaintenancesInput.schema';
import { UserUncheckedCreateWithoutAssignedMaintenancesInputObjectSchema } from './UserUncheckedCreateWithoutAssignedMaintenancesInput.schema';
import { UserWhereInputObjectSchema } from './UserWhereInput.schema'

export const UserUpsertWithoutAssignedMaintenancesInputObjectSchema: z.ZodType<Prisma.UserUpsertWithoutAssignedMaintenancesInput, Prisma.UserUpsertWithoutAssignedMaintenancesInput> = z.object({
  update: z.union([z.lazy(() => UserUpdateWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutAssignedMaintenancesInputObjectSchema)]),
  create: z.union([z.lazy(() => UserCreateWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutAssignedMaintenancesInputObjectSchema)]),
  where: z.lazy(() => UserWhereInputObjectSchema).optional()
}).strict();
export const UserUpsertWithoutAssignedMaintenancesInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => UserUpdateWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutAssignedMaintenancesInputObjectSchema)]),
  create: z.union([z.lazy(() => UserCreateWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutAssignedMaintenancesInputObjectSchema)]),
  where: z.lazy(() => UserWhereInputObjectSchema).optional()
}).strict();
