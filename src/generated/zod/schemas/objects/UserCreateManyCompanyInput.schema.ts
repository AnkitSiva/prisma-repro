import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserRoleSchema } from '../enums/UserRole.schema'

export const UserCreateManyCompanyInputObjectSchema: z.ZodType<Prisma.UserCreateManyCompanyInput, Prisma.UserCreateManyCompanyInput> = z.object({
  id: z.string().optional(),
  name: z.string().nullish(),
  email: z.string(),
  emailVerified: z.date().nullish(),
  image: z.string().nullish(),
  role: UserRoleSchema.optional()
}).strict();
export const UserCreateManyCompanyInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string().nullish(),
  email: z.string(),
  emailVerified: z.date().nullish(),
  image: z.string().nullish(),
  role: UserRoleSchema.optional()
}).strict();
