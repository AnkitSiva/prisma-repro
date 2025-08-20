import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionSelectObjectSchema } from './MaintenanceQuestionSelect.schema';
import { MaintenanceQuestionIncludeObjectSchema } from './MaintenanceQuestionInclude.schema'

export const MaintenanceQuestionArgsObjectSchema = z.object({
  select: z.lazy(() => MaintenanceQuestionSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceQuestionIncludeObjectSchema).optional()
}).strict();
export const MaintenanceQuestionArgsObjectZodSchema = z.object({
  select: z.lazy(() => MaintenanceQuestionSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceQuestionIncludeObjectSchema).optional()
}).strict();
