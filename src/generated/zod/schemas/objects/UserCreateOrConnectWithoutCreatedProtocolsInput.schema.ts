import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';
import { UserCreateWithoutCreatedProtocolsInputObjectSchema } from './UserCreateWithoutCreatedProtocolsInput.schema';
import { UserUncheckedCreateWithoutCreatedProtocolsInputObjectSchema } from './UserUncheckedCreateWithoutCreatedProtocolsInput.schema'

export const UserCreateOrConnectWithoutCreatedProtocolsInputObjectSchema: z.ZodType<Prisma.UserCreateOrConnectWithoutCreatedProtocolsInput, Prisma.UserCreateOrConnectWithoutCreatedProtocolsInput> = z.object({
  where: z.lazy(() => UserWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => UserCreateWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutCreatedProtocolsInputObjectSchema)])
}).strict();
export const UserCreateOrConnectWithoutCreatedProtocolsInputObjectZodSchema = z.object({
  where: z.lazy(() => UserWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => UserCreateWithoutCreatedProtocolsInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutCreatedProtocolsInputObjectSchema)])
}).strict();
