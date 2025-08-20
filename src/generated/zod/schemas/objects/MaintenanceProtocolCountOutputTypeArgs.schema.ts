import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCountOutputTypeSelectObjectSchema } from './MaintenanceProtocolCountOutputTypeSelect.schema'

export const MaintenanceProtocolCountOutputTypeArgsObjectSchema = z.object({
  select: z.lazy(() => MaintenanceProtocolCountOutputTypeSelectObjectSchema).optional()
}).strict();
export const MaintenanceProtocolCountOutputTypeArgsObjectZodSchema = z.object({
  select: z.lazy(() => MaintenanceProtocolCountOutputTypeSelectObjectSchema).optional()
}).strict();
