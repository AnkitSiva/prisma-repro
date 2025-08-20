import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { PostCreateManyAuthorInputObjectSchema } from './PostCreateManyAuthorInput.schema'

export const PostCreateManyAuthorInputEnvelopeObjectSchema: z.ZodType<Prisma.PostCreateManyAuthorInputEnvelope, Prisma.PostCreateManyAuthorInputEnvelope> = z.object({
  data: z.union([z.lazy(() => PostCreateManyAuthorInputObjectSchema), z.lazy(() => PostCreateManyAuthorInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const PostCreateManyAuthorInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => PostCreateManyAuthorInputObjectSchema), z.lazy(() => PostCreateManyAuthorInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
