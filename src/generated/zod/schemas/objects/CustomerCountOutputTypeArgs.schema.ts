import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { CustomerCountOutputTypeSelectObjectSchema } from './CustomerCountOutputTypeSelect.schema'

export const CustomerCountOutputTypeArgsObjectSchema = z.object({
  select: z.lazy(() => CustomerCountOutputTypeSelectObjectSchema).optional()
}).strict();
export const CustomerCountOutputTypeArgsObjectZodSchema = z.object({
  select: z.lazy(() => CustomerCountOutputTypeSelectObjectSchema).optional()
}).strict();
