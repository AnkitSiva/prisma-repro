import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { PostWhereUniqueInputObjectSchema } from './PostWhereUniqueInput.schema';
import { PostUpdateWithoutAuthorInputObjectSchema } from './PostUpdateWithoutAuthorInput.schema';
import { PostUncheckedUpdateWithoutAuthorInputObjectSchema } from './PostUncheckedUpdateWithoutAuthorInput.schema'

export const PostUpdateWithWhereUniqueWithoutAuthorInputObjectSchema: z.ZodType<Prisma.PostUpdateWithWhereUniqueWithoutAuthorInput, Prisma.PostUpdateWithWhereUniqueWithoutAuthorInput> = z.object({
  where: z.lazy(() => PostWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => PostUpdateWithoutAuthorInputObjectSchema), z.lazy(() => PostUncheckedUpdateWithoutAuthorInputObjectSchema)])
}).strict();
export const PostUpdateWithWhereUniqueWithoutAuthorInputObjectZodSchema = z.object({
  where: z.lazy(() => PostWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => PostUpdateWithoutAuthorInputObjectSchema), z.lazy(() => PostUncheckedUpdateWithoutAuthorInputObjectSchema)])
}).strict();
