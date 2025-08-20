import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { UserArgsObjectSchema } from './UserArgs.schema'

export const PostIncludeObjectSchema: z.ZodType<Prisma.PostInclude, Prisma.PostInclude> = z.object({
  author: z.union([z.boolean(), z.lazy(() => UserArgsObjectSchema)]).optional()
}).strict();
export const PostIncludeObjectZodSchema = z.object({
  author: z.union([z.boolean(), z.lazy(() => UserArgsObjectSchema)]).optional()
}).strict();
