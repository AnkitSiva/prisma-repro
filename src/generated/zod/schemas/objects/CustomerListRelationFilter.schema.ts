import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerWhereInputObjectSchema } from './CustomerWhereInput.schema'

export const CustomerListRelationFilterObjectSchema: z.ZodType<Prisma.CustomerListRelationFilter, Prisma.CustomerListRelationFilter> = z.object({
  every: z.lazy(() => CustomerWhereInputObjectSchema).optional(),
  some: z.lazy(() => CustomerWhereInputObjectSchema).optional(),
  none: z.lazy(() => CustomerWhereInputObjectSchema).optional()
}).strict();
export const CustomerListRelationFilterObjectZodSchema = z.object({
  every: z.lazy(() => CustomerWhereInputObjectSchema).optional(),
  some: z.lazy(() => CustomerWhereInputObjectSchema).optional(),
  none: z.lazy(() => CustomerWhereInputObjectSchema).optional()
}).strict();
