import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCountOutputTypeSelectObjectSchema } from './MaintenanceCountOutputTypeSelect.schema'

export const MaintenanceCountOutputTypeArgsObjectSchema = z.object({
  select: z.lazy(() => MaintenanceCountOutputTypeSelectObjectSchema).optional()
}).strict();
export const MaintenanceCountOutputTypeArgsObjectZodSchema = z.object({
  select: z.lazy(() => MaintenanceCountOutputTypeSelectObjectSchema).optional()
}).strict();
