import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';
import { UserCreateWithoutAssignedMaintenancesInputObjectSchema } from './UserCreateWithoutAssignedMaintenancesInput.schema';
import { UserUncheckedCreateWithoutAssignedMaintenancesInputObjectSchema } from './UserUncheckedCreateWithoutAssignedMaintenancesInput.schema'

export const UserCreateOrConnectWithoutAssignedMaintenancesInputObjectSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutAssignedMaintenancesInput, Prisma.UserCreateOrConnectWithoutAssignedMaintenancesInput> = z.object({
  where: z.lazy(() => UserWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => UserCreateWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutAssignedMaintenancesInputObjectSchema)])
}).strict();
export const UserCreateOrConnectWithoutAssignedMaintenancesInputObjectZodSchema = z.object({
  where: z.lazy(() => UserWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => UserCreateWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutAssignedMaintenancesInputObjectSchema)])
}).strict();
