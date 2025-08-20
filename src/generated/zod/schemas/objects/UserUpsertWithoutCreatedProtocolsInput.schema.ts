import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserUpdateWithoutCreatedProtocolsInputObjectSchema } from './UserUpdateWithoutCreatedProtocolsInput.schema';
import { UserUncheckedUpdateWithoutCreatedProtocolsInputObjectSchema } from './UserUncheckedUpdateWithoutCreatedProtocolsInput.schema';
import { UserCreateWithoutCreatedProtocolsInputObjectSchema } from './UserCreateWithoutCreatedProtocolsInput.schema';
import { UserUncheckedCreateWithoutCreatedProtocolsInputObjectSchema } from './UserUncheckedCreateWithoutCreatedProtocolsInput.schema';
import { UserWhereInputObjectSchema } from './UserWhereInput.schema'

export const UserUpsertWithoutCreatedProtocolsInputObjectSchema: z.ZodType<Prisma.UserUpsertWithoutCreatedProtocolsInput, Prisma.UserUpsertWithoutCreatedProtocolsInput> = z.object({
  update: z.union([z.lazy(() => UserUpdateWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutCreatedProtocolsInputObjectSchema)]),
  create: z.union([z.lazy(() => UserCreateWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutCreatedProtocolsInputObjectSchema)]),
  where: z.lazy(() => UserWhereInputObjectSchema).optional()
}).strict();
export const UserUpsertWithoutCreatedProtocolsInputObjectZodSchema = z.object({
  update: z.union([z.lazy(() => UserUpdateWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutCreatedProtocolsInputObjectSchema)]),
  create: z.union([z.lazy(() => UserCreateWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutCreatedProtocolsInputObjectSchema)]),
  where: z.lazy(() => UserWhereInputObjectSchema).optional()
}).strict();
