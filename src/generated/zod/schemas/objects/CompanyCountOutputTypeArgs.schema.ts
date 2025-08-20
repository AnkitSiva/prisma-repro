import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CompanyCountOutputTypeSelectObjectSchema } from './CompanyCountOutputTypeSelect.schema'

export const CompanyCountOutputTypeArgsObjectSchema = z.object({
  select: z.lazy(() => CompanyCountOutputTypeSelectObjectSchema).optional()
}).strict();
export const CompanyCountOutputTypeArgsObjectZodSchema = z.object({
  select: z.lazy(() => CompanyCountOutputTypeSelectObjectSchema).optional()
}).strict();
