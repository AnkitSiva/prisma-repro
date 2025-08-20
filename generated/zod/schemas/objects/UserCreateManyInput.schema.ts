import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const UserCreateManyInputObjectSchema: z.ZodType<Prisma.UserCreateManyInput, Prisma.UserCreateManyInput> = z.object({
  id: z.number().int().optional(),
  email: z.string(),
  name: z.string().nullish()
}).strict();
export const UserCreateManyInputObjectZodSchema = z.object({
  id: z.number().int().optional(),
  email: z.string(),
  name: z.string().nullish()
}).strict();
