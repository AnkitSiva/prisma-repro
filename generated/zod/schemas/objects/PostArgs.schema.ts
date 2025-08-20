import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { PostSelectObjectSchema } from './PostSelect.schema';
import { PostIncludeObjectSchema } from './PostInclude.schema'

export const PostArgsObjectSchema = z.object({
  select: z.lazy(() => PostSelectObjectSchema).optional(),
  include: z.lazy(() => PostIncludeObjectSchema).optional()
}).strict();
export const PostArgsObjectZodSchema = z.object({
  select: z.lazy(() => PostSelectObjectSchema).optional(),
  include: z.lazy(() => PostIncludeObjectSchema).optional()
}).strict();
