import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerWhereInputObjectSchema } from './CustomerWhereInput.schema'

export const CustomerScalarRelationFilterObjectSchema: z.ZodType<Prisma.CustomerScalarRelationFilter, Prisma.CustomerScalarRelationFilter> = z.object({
  is: z.lazy(() => CustomerWhereInputObjectSchema).optional(),
  isNot: z.lazy(() => CustomerWhereInputObjectSchema).optional()
}).strict();
export const CustomerScalarRelationFilterObjectZodSchema = z.object({
  is: z.lazy(() => CustomerWhereInputObjectSchema).optional(),
  isNot: z.lazy(() => CustomerWhereInputObjectSchema).optional()
}).strict();
