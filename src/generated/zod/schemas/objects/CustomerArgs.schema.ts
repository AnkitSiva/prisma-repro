import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerSelectObjectSchema } from './CustomerSelect.schema';
import { CustomerIncludeObjectSchema } from './CustomerInclude.schema'

export const CustomerArgsObjectSchema = z.object({
  select: z.lazy(() => CustomerSelectObjectSchema).optional(),
  include: z.lazy(() => CustomerIncludeObjectSchema).optional()
}).strict();
export const CustomerArgsObjectZodSchema = z.object({
  select: z.lazy(() => CustomerSelectObjectSchema).optional(),
  include: z.lazy(() => CustomerIncludeObjectSchema).optional()
}).strict();
