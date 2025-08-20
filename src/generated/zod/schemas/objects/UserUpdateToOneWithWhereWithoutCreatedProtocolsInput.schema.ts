import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserWhereInputObjectSchema } from './UserWhereInput.schema';
import { UserUpdateWithoutCreatedProtocolsInputObjectSchema } from './UserUpdateWithoutCreatedProtocolsInput.schema';
import { UserUncheckedUpdateWithoutCreatedProtocolsInputObjectSchema } from './UserUncheckedUpdateWithoutCreatedProtocolsInput.schema'

export const UserUpdateToOneWithWhereWithoutCreatedProtocolsInputObjectSchema: z.ZodType<Prisma.UserUpdateToOneWithWhereWithoutCreatedProtocolsInput, Prisma.UserUpdateToOneWithWhereWithoutCreatedProtocolsInput> = z.object({
  where: z.lazy(() => UserWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => UserUpdateWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutCreatedProtocolsInputObjectSchema)])
}).strict();
export const UserUpdateToOneWithWhereWithoutCreatedProtocolsInputObjectZodSchema = z.object({
  where: z.lazy(() => UserWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => UserUpdateWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutCreatedProtocolsInputObjectSchema)])
}).strict();
