import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserWhereUniqueInputObjectSchema } from './UserWhereUniqueInput.schema';
import { UserUpdateWithoutCompanyInputObjectSchema } from './UserUpdateWithoutCompanyInput.schema';
import { UserUncheckedUpdateWithoutCompanyInputObjectSchema } from './UserUncheckedUpdateWithoutCompanyInput.schema'

export const UserUpdateWithWhereUniqueWithoutCompanyInputObjectSchema: z.ZodType<Prisma.UserUpdateWithWhereUniqueWithoutCompanyInput, Prisma.UserUpdateWithWhereUniqueWithoutCompanyInput> = z.object({
  where: z.lazy(() => UserWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => UserUpdateWithoutCompanyInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutCompanyInputObjectSchema)])
}).strict();
export const UserUpdateWithWhereUniqueWithoutCompanyInputObjectZodSchema = z.object({
  where: z.lazy(() => UserWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => UserUpdateWithoutCompanyInputObjectSchema), z.lazy(() => UserUncheckedUpdateWithoutCompanyInputObjectSchema)])
}).strict();
