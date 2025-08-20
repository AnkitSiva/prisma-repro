import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { PostWhereInputObjectSchema } from './PostWhereInput.schema'

export const PostListRelationFilterObjectSchema: z.ZodType<Prisma.PostListRelationFilter, Prisma.PostListRelationFilter> = z.object({
  every: z.lazy(() => PostWhereInputObjectSchema).optional(),
  some: z.lazy(() => PostWhereInputObjectSchema).optional(),
  none: z.lazy(() => PostWhereInputObjectSchema).optional()
}).strict();
export const PostListRelationFilterObjectZodSchema = z.object({
  every: z.lazy(() => PostWhereInputObjectSchema).optional(),
  some: z.lazy(() => PostWhereInputObjectSchema).optional(),
  none: z.lazy(() => PostWhereInputObjectSchema).optional()
}).strict();
