import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserCreateWithoutAssignedMaintenancesInputObjectSchema } from './UserCreateWithoutAssignedMaintenancesInput.schema';
import { UserUncheckedCreateWithoutAssignedMaintenancesInputObjectSchema } from './UserUncheckedCreateWithoutAssignedMaintenancesInput.schema';
import { UserCreateOrConnectWithoutAssignedMaintenancesInputObjectSchema } from './UserCreateOrConnectWithoutAssignedMaintenancesInput.schema';
import { UserUpsertWithoutAssignedMaintenancesInputObjectSchema } from './UserUpsertWithoutAssignedMaintenancesInput.schema';
import { UserWhereInputObjectSchema } from './UserWhereInput.schema';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';
import { UserUpdateToOneWithWhereWithoutAssignedMaintenancesInputObjectSchema } from './UserUpdateToOneWithWhereWithoutAssignedMaintenancesInput.schema';
import { UserUpdateWithoutAssignedMaintenancesInputObjectSchema } from './UserUpdateWithoutAssignedMaintenancesInput.schema';
import { UserUncheckedUpdateWithoutAssignedMaintenancesInputObjectSchema } from './UserUncheckedUpdateWithoutAssignedMaintenancesInput.schema'

export const UserUpdateOneWithoutAssignedMaintenancesNestedInputObjectSchema: z.ZodType<Prisma.UserUpdateOneWithoutAssignedMaintenancesNestedInput, Prisma.UserUpdateOneWithoutAssignedMaintenancesNestedInput> = z.object({
  create: z.union([z.lazy(() => UserCreateWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutAssignedMaintenancesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutAssignedMaintenancesInputObjectSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutAssignedMaintenancesInputObjectSchema).optional(),
  disconnect: z.union([z.boolean(), z.lazy(() => UserWhereInputObjectSchema)]).optional(),
  delete: z.union([z.boolean(), z.lazy(() => UserWhereInputObjectSchema)]).optional(),
  connect: z.lazy(() => UserWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => UserUpdateToOneWithWhereWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUpdateWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutAssignedMaintenancesInputObjectSchema)]).optional()
}).strict();
export const UserUpdateOneWithoutAssignedMaintenancesNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => UserCreateWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutAssignedMaintenancesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutAssignedMaintenancesInputObjectSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutAssignedMaintenancesInputObjectSchema).optional(),
  disconnect: z.union([z.boolean(), z.lazy(() => UserWhereInputObjectSchema)]).optional(),
  delete: z.union([z.boolean(), z.lazy(() => UserWhereInputObjectSchema)]).optional(),
  connect: z.lazy(() => UserWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => UserUpdateToOneWithWhereWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUpdateWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutAssignedMaintenancesInputObjectSchema)]).optional()
}).strict();
