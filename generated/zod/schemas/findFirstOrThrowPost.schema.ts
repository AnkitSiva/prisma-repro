import type { Prisma } from '../../prisma';
import { z } from 'zod';
import { PostIncludeObjectSchema } from './objects/PostInclude.schema';
import { PostOrderByWithRelationInputObjectSchema } from './objects/PostOrderByWithRelationInput.schema';
import { PostWhereInputObjectSchema } from './objects/PostWhereInput.schema';
import { PostWhereUniqueInputObjectSchema } from './objects/PostWhereUniqueInput.schema';
import { PostScalarFieldEnumSchema } from './enums/PostScalarFieldEnum.schema';
import { UserArgsObjectSchema } from './objects/UserArgs.schema'

// Select schema needs to be in file to prevent circular imports
//------------------------------------------------------

export const PostFindFirstOrThrowSelectSchema: z.ZodType<Prisma.PostSelect, Prisma.PostSelect> = z.object({
    id: z.boolean().optional(),
    title: z.boolean().optional(),
    content: z.boolean().optional(),
    published: z.boolean().optional(),
    author: z.boolean().optional(),
    authorId: z.boolean().optional()
  }).strict();

export const PostFindFirstOrThrowSelectZodSchema = z.object({
    id: z.boolean().optional(),
    title: z.boolean().optional(),
    content: z.boolean().optional(),
    published: z.boolean().optional(),
    author: z.boolean().optional(),
    authorId: z.boolean().optional()
  }).strict();

export const PostFindFirstOrThrowSchema: z.ZodType<Prisma.PostFindFirstOrThrowArgs, Prisma.PostFindFirstOrThrowArgs> = z.object({ select: PostFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => PostIncludeObjectSchema.optional()), orderBy: z.union([PostOrderByWithRelationInputObjectSchema, PostOrderByWithRelationInputObjectSchema.array()]).optional(), where: PostWhereInputObjectSchema.optional(), cursor: PostWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([PostScalarFieldEnumSchema, PostScalarFieldEnumSchema.array()]).optional() }).strict();

export const PostFindFirstOrThrowZodSchema = z.object({ select: PostFindFirstOrThrowSelectSchema.optional(), include: z.lazy(() => PostIncludeObjectSchema.optional()), orderBy: z.union([PostOrderByWithRelationInputObjectSchema, PostOrderByWithRelationInputObjectSchema.array()]).optional(), where: PostWhereInputObjectSchema.optional(), cursor: PostWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), distinct: z.union([PostScalarFieldEnumSchema, PostScalarFieldEnumSchema.array()]).optional() }).strict();