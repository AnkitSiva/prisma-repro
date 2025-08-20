import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';
import { UserUpdateWithoutCompanyInputObjectSchema } from './UserUpdateWithoutCompanyInput.schema';
import { UserUncheckedUpdateWithoutCompanyInputObjectSchema } from './UserUncheckedUpdateWithoutCompanyInput.schema';
import { UserCreateWithoutCompanyInputObjectSchema } from './UserCreateWithoutCompanyInput.schema';
import { UserUncheckedCreateWithoutCompanyInputObjectSchema } from './UserUncheckedCreateWithoutCompanyInput.schema'

export const UserUpsertWithWhereUniqueWithoutCompanyInputObjectSchema: z.ZodType<Prisma.UserUpsertWithWhereUniqueWithoutCompanyInput, Prisma.UserUpsertWithWhereUniqueWithoutCompanyInput> = z.object({
  where: z.lazy(() => UserWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => UserUpdateWithoutCompanyInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutCompanyInputObjectSchema)]),
  create: z.union([z.lazy(() => UserCreateWithoutCompanyInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutCompanyInputObjectSchema)])
}).strict();
export const UserUpsertWithWhereUniqueWithoutCompanyInputObjectZodSchema = z.object({
  where: z.lazy(() => UserWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => UserUpdateWithoutCompanyInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutCompanyInputObjectSchema)]),
  create: z.union([z.lazy(() => UserCreateWithoutCompanyInputObjectSchema), z.lazy(() => UserUncheckedCreateWithoutCompanyInputObjectSchema)])
}).strict();
