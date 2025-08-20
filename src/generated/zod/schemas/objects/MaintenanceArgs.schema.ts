import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceSelectObjectSchema } from './MaintenanceSelect.schema';
import { MaintenanceIncludeObjectSchema } from './MaintenanceInclude.schema'

export const MaintenanceArgsObjectSchema = z.object({
  select: z.lazy(() => MaintenanceSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceIncludeObjectSchema).optional()
}).strict();
export const MaintenanceArgsObjectZodSchema = z.object({
  select: z.lazy(() => MaintenanceSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceIncludeObjectSchema).optional()
}).strict();
