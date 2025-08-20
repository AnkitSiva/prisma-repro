import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const PostWhereUniqueInputObjectSchema: z.ZodType<Prisma.PostWhereUniqueInput, Prisma.PostWhereUniqueInput> = z.object({
  id: z.number().int()
}).strict();
export const PostWhereUniqueInputObjectZodSchema = z.object({
  id: z.number().int()
}).strict();
