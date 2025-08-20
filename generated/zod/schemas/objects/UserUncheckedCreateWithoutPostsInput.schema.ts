import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const UserUncheckedCreateWithoutPostsInputObjectSchema: z.ZodType<Prisma.UserUncheckedCreateWithoutPostsInput, Prisma.UserUncheckedCreateWithoutPostsInput> = z.object({
  id: z.number().int().optional(),
  email: z.string(),
  name: z.string().nullish()
}).strict();
export const UserUncheckedCreateWithoutPostsInputObjectZodSchema = z.object({
  id: z.number().int().optional(),
  email: z.string(),
  name: z.string().nullish()
}).strict();
