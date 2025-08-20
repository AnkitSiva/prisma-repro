import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const UserCreateWithoutPostsInputObjectSchema: z.ZodType<Prisma.UserCreateWithoutPostsInput, Prisma.UserCreateWithoutPostsInput> = z.object({
  email: z.string(),
  name: z.string().nullish()
}).strict();
export const UserCreateWithoutPostsInputObjectZodSchema = z.object({
  email: z.string(),
  name: z.string().nullish()
}).strict();
