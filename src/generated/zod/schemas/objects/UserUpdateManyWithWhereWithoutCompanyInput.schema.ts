import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserScalarWhereInputObjectSchema } from './UserScalarWhereInput.schema';
import { UserUpdateManyMutationInputObjectSchema } from './UserUpdateManyMutationInput.schema';
import { UserUncheckedUpdateManyWithoutCompanyInputObjectSchema } from './UserUncheckedUpdateManyWithoutCompanyInput.schema'

export const UserUpdateManyWithWhereWithoutCompanyInputObjectSchema: z.ZodType<Prisma.UserUpdateManyWithWhereWithoutCompanyInput, Prisma.UserUpdateManyWithWhereWithoutCompanyInput> = z.object({
  where: z.lazy(() => UserScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => UserUpdateManyMutationInputObjectSchema), z.lazy(() => UserUncheckedUpdateManyWithoutCompanyInputObjectSchema)])
}).strict();
export const UserUpdateManyWithWhereWithoutCompanyInputObjectZodSchema = z.object({
  where: z.lazy(() => UserScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => UserUpdateManyMutationInputObjectSchema), z.lazy(() => UserUncheckedUpdateManyWithoutCompanyInputObjectSchema)])
}).strict();
