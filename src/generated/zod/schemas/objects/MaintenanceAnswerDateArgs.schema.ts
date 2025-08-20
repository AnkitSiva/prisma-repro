import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateSelectObjectSchema } from './MaintenanceAnswerDateSelect.schema';
import { MaintenanceAnswerDateIncludeObjectSchema } from './MaintenanceAnswerDateInclude.schema'

export const MaintenanceAnswerDateArgsObjectSchema = z.object({
  select: z.lazy(() => MaintenanceAnswerDateSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceAnswerDateIncludeObjectSchema).optional()
}).strict();
export const MaintenanceAnswerDateArgsObjectZodSchema = z.object({
  select: z.lazy(() => MaintenanceAnswerDateSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceAnswerDateIncludeObjectSchema).optional()
}).strict();
