import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const CustomerWhereUniqueInputObjectSchema: z.ZodType<Prisma.CustomerWhereUniqueInput, Prisma.CustomerWhereUniqueInput> = z.object({
  id: z.string()
}).strict();
export const CustomerWhereUniqueInputObjectZodSchema = z.object({
  id: z.string()
}).strict();
