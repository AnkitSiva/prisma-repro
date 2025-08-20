import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanSelectObjectSchema } from './MaintenanceAnswerBooleanSelect.schema';
import { MaintenanceAnswerBooleanIncludeObjectSchema } from './MaintenanceAnswerBooleanInclude.schema'

export const MaintenanceAnswerBooleanArgsObjectSchema = z.object({
  select: z.lazy(() => MaintenanceAnswerBooleanSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceAnswerBooleanIncludeObjectSchema).optional()
}).strict();
export const MaintenanceAnswerBooleanArgsObjectZodSchema = z.object({
  select: z.lazy(() => MaintenanceAnswerBooleanSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceAnswerBooleanIncludeObjectSchema).optional()
}).strict();
