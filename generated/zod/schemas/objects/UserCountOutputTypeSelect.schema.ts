import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const UserCountOutputTypeSelectObjectSchema: z.ZodType<Prisma.UserCountOutputTypeSelect, Prisma.UserCountOutputTypeSelect> = z.object({
  posts: z.boolean().optional()
}).strict();
export const UserCountOutputTypeSelectObjectZodSchema = z.object({
  posts: z.boolean().optional()
}).strict();
