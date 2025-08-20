import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeSelectObjectSchema } from './MaintenanceTypeSelect.schema';
import { MaintenanceTypeIncludeObjectSchema } from './MaintenanceTypeInclude.schema'

export const MaintenanceTypeArgsObjectSchema = z.object({
  select: z.lazy(() => MaintenanceTypeSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceTypeIncludeObjectSchema).optional()
}).strict();
export const MaintenanceTypeArgsObjectZodSchema = z.object({
  select: z.lazy(() => MaintenanceTypeSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceTypeIncludeObjectSchema).optional()
}).strict();
