import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeCountOutputTypeSelectObjectSchema } from './MaintenanceTypeCountOutputTypeSelect.schema'

export const MaintenanceTypeCountOutputTypeArgsObjectSchema = z.object({
  select: z.lazy(() => MaintenanceTypeCountOutputTypeSelectObjectSchema).optional()
}).strict();
export const MaintenanceTypeCountOutputTypeArgsObjectZodSchema = z.object({
  select: z.lazy(() => MaintenanceTypeCountOutputTypeSelectObjectSchema).optional()
}).strict();
