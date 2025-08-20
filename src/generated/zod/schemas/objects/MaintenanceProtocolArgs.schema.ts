import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolSelectObjectSchema } from './MaintenanceProtocolSelect.schema';
import { MaintenanceProtocolIncludeObjectSchema } from './MaintenanceProtocolInclude.schema'

export const MaintenanceProtocolArgsObjectSchema = z.object({
  select: z.lazy(() => MaintenanceProtocolSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceProtocolIncludeObjectSchema).optional()
}).strict();
export const MaintenanceProtocolArgsObjectZodSchema = z.object({
  select: z.lazy(() => MaintenanceProtocolSelectObjectSchema).optional(),
  include: z.lazy(() => MaintenanceProtocolIncludeObjectSchema).optional()
}).strict();
