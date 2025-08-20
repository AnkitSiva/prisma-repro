import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CompanySelectObjectSchema } from './CompanySelect.schema';
import { CompanyIncludeObjectSchema } from './CompanyInclude.schema'

export const CompanyArgsObjectSchema = z.object({
  select: z.lazy(() => CompanySelectObjectSchema).optional(),
  include: z.lazy(() => CompanyIncludeObjectSchema).optional()
}).strict();
export const CompanyArgsObjectZodSchema = z.object({
  select: z.lazy(() => CompanySelectObjectSchema).optional(),
  include: z.lazy(() => CompanyIncludeObjectSchema).optional()
}).strict();
