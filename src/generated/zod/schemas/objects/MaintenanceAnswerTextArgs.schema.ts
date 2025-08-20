import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextSelectObjectSchema } from './MaintenanceAnswerTextSelect.schema';
import { MaintenanceAnswerTextIncludeObjectSchema } from './MaintenanceAnswerTextInclude.schema'

export const MaintenanceAnswerTextArgsObjectSchema = z.object({
  select: z.lazy(() => MaintenanceAnswerTextSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceAnswerTextIncludeObjectSchema).optional()
}).strict();
export const MaintenanceAnswerTextArgsObjectZodSchema = z.object({
  select: z.lazy(() => MaintenanceAnswerTextSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceAnswerTextIncludeObjectSchema).optional()
}).strict();
