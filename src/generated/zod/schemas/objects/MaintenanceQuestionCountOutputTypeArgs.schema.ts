import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionCountOutputTypeSelectObjectSchema } from './MaintenanceQuestionCountOutputTypeSelect.schema'

export const MaintenanceQuestionCountOutputTypeArgsObjectSchema = z.object({
  select: z.lazy(() => MaintenanceQuestionCountOutputTypeSelectObjectSchema).optional()
}).strict();
export const MaintenanceQuestionCountOutputTypeArgsObjectZodSchema = z.object({
  select: z.lazy(() => MaintenanceQuestionCountOutputTypeSelectObjectSchema).optional()
}).strict();
