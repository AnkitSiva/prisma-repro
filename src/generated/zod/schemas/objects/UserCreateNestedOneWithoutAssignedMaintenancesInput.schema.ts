import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserCreateWithoutAssignedMaintenancesInputObjectSchema } from './UserCreateWithoutAssignedMaintenancesInput.schema';
import { UserUncheckedCreateWithoutAssignedMaintenancesInputObjectSchema } from './UserUncheckedCreateWithoutAssignedMaintenancesInput.schema';
import { UserCreateOrConnectWithoutAssignedMaintenancesInputObjectSchema } from './UserCreateOrConnectWithoutAssignedMaintenancesInput.schema';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema'

export const UserCreateNestedOneWithoutAssignedMaintenancesInputObjectSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutAssignedMaintenancesInput, Prisma.UserCreateNestedOneWithoutAssignedMaintenancesInput> = z.object({
  create: z.union([z.lazy(() => UserCreateWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutAssignedMaintenancesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutAssignedMaintenancesInputObjectSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputObjectSchema).optional()
}).strict();
export const UserCreateNestedOneWithoutAssignedMaintenancesInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => UserCreateWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutAssignedMaintenancesInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutAssignedMaintenancesInputObjectSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputObjectSchema).optional()
}).strict();
