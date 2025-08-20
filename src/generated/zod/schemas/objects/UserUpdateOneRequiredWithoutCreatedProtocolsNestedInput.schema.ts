import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserCreateWithoutCreatedProtocolsInputObjectSchema } from './UserCreateWithoutCreatedProtocolsInput.schema';
import { UserUncheckedCreateWithoutCreatedProtocolsInputObjectSchema } from './UserUncheckedCreateWithoutCreatedProtocolsInput.schema';
import { UserCreateOrConnectWithoutCreatedProtocolsInputObjectSchema } from './UserCreateOrConnectWithoutCreatedProtocolsInput.schema';
import { UserUpsertWithoutCreatedProtocolsInputObjectSchema } from './UserUpsertWithoutCreatedProtocolsInput.schema';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';
import { UserUpdateToOneWithWhereWithoutCreatedProtocolsInputObjectSchema } from './UserUpdateToOneWithWhereWithoutCreatedProtocolsInput.schema';
import { UserUpdateWithoutCreatedProtocolsInputObjectSchema } from './UserUpdateWithoutCreatedProtocolsInput.schema';
import { UserUncheckedUpdateWithoutCreatedProtocolsInputObjectSchema } from './UserUncheckedUpdateWithoutCreatedProtocolsInput.schema'

export const UserUpdateOneRequiredWithoutCreatedProtocolsNestedInputObjectSchema: z.ZodType<Prisma.UserUpdateOneRequiredWithoutCreatedProtocolsNestedInput, Prisma.UserUpdateOneRequiredWithoutCreatedProtocolsNestedInput> = z.object({
  create: z.union([z.lazy(() => UserCreateWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutCreatedProtocolsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutCreatedProtocolsInputObjectSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutCreatedProtocolsInputObjectSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => UserUpdateToOneWithWhereWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUpdateWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutCreatedProtocolsInputObjectSchema)]).optional()
}).strict();
export const UserUpdateOneRequiredWithoutCreatedProtocolsNestedInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => UserCreateWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutCreatedProtocolsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutCreatedProtocolsInputObjectSchema).optional(),
  upsert: z.lazy(() => UserUpsertWithoutCreatedProtocolsInputObjectSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => UserUpdateToOneWithWhereWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUpdateWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutCreatedProtocolsInputObjectSchema)]).optional()
}).strict();
