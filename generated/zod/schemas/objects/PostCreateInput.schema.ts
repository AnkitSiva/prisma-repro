import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserCreateNestedOneWithoutPostsInputObjectSchema } from './UserCreateNestedOneWithoutPostsInput.schema'

export const PostCreateInputObjectSchema: z.ZodType<Prisma.PostCreateInput, Prisma.PostCreateInput> = z.object({
  title: z.string(),
  content: z.string().nullish(),
  published: z.boolean().optional(),
  author: z.lazy(() => UserCreateNestedOneWithoutPostsInputObjectSchema)
}).strict();
export const PostCreateInputObjectZodSchema = z.object({
  title: z.string(),
  content: z.string().nullish(),
  published: z.boolean().optional(),
  author: z.lazy(() => UserCreateNestedOneWithoutPostsInputObjectSchema)
}).strict();
