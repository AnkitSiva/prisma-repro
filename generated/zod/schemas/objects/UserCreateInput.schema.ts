import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { PostCreateNestedManyWithoutAuthorInputObjectSchema } from './PostCreateNestedManyWithoutAuthorInput.schema'

export const UserCreateInputObjectSchema: z.ZodType<Prisma.UserCreateInput, Prisma.UserCreateInput> = z.object({
  email: z.string(),
  name: z.string().nullish(),
  posts: z.lazy(() => PostCreateNestedManyWithoutAuthorInputObjectSchema).optional()
}).strict();
export const UserCreateInputObjectZodSchema = z.object({
  email: z.string(),
  name: z.string().nullish(),
  posts: z.lazy(() => PostCreateNestedManyWithoutAuthorInputObjectSchema).optional()
}).strict();
