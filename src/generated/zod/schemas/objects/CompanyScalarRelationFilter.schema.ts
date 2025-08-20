import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CompanyWhereInputObjectSchema } from './CompanyWhereInput.schema'

export const CompanyScalarRelationFilterObjectSchema: z.ZodType<Prisma.CompanyScalarRelationFilter, Prisma.CompanyScalarRelationFilter> = z.object({
  is: z.lazy(() => CompanyWhereInputObjectSchema).optional(),
  isNot: z.lazy(() => CompanyWhereInputObjectSchema).optional()
}).strict();
export const CompanyScalarRelationFilterObjectZodSchema = z.object({
  is: z.lazy(() => CompanyWhereInputObjectSchema).optional(),
  isNot: z.lazy(() => CompanyWhereInputObjectSchema).optional()
}).strict();
