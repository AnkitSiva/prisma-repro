import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserCreateWithoutCreatedProtocolsInputObjectSchema } from './UserCreateWithoutCreatedProtocolsInput.schema';
import { UserUncheckedCreateWithoutCreatedProtocolsInputObjectSchema } from './UserUncheckedCreateWithoutCreatedProtocolsInput.schema';
import { UserCreateOrConnectWithoutCreatedProtocolsInputObjectSchema } from './UserCreateOrConnectWithoutCreatedProtocolsInput.schema';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema'

export const UserCreateNestedOneWithoutCreatedProtocolsInputObjectSchema: z.ZodType<Prisma.UserCreateNestedOneWithoutCreatedProtocolsInput, Prisma.UserCreateNestedOneWithoutCreatedProtocolsInput> = z.object({
  create: z.union([z.lazy(() => UserCreateWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutCreatedProtocolsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutCreatedProtocolsInputObjectSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputObjectSchema).optional()
}).strict();
export const UserCreateNestedOneWithoutCreatedProtocolsInputObjectZodSchema = z.object({
  create: z.union([z.lazy(() => UserCreateWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutCreatedProtocolsInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => UserCreateOrConnectWithoutCreatedProtocolsInputObjectSchema).optional(),
  connect: z.lazy(() => UserWhereUniqueInputObjectSchema).optional()
}).strict();
