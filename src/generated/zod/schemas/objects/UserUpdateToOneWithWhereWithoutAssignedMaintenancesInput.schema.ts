import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserWhereInputObjectSchema } from './UserWhereInput.schema';
import { UserUpdateWithoutAssignedMaintenancesInputObjectSchema } from './UserUpdateWithoutAssignedMaintenancesInput.schema';
import { UserUncheckedUpdateWithoutAssignedMaintenancesInputObjectSchema } from './UserUncheckedUpdateWithoutAssignedMaintenancesInput.schema'

export const UserUpdateToOneWithWhereWithoutAssignedMaintenancesInputObjectSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutAssignedMaintenancesInput, Prisma.UserUpdateToOneWithWhereWithoutAssignedMaintenancesInput> = z.object({
  where: z.lazy(() => UserWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => UserUpdateWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutAssignedMaintenancesInputObjectSchema)])
}).strict();
export const UserUpdateToOneWithWhereWithoutAssignedMaintenancesInputObjectZodSchema = z.object({
  where: z.lazy(() => UserWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => UserUpdateWithoutAssignedMaintenancesInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutAssignedMaintenancesInputObjectSchema)])
}).strict();
