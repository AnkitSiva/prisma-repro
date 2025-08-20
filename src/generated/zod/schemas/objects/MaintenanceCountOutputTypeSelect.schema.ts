import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceCountOutputTypeSelectObjectSchema: z.ZodType<Prisma.MaintenanceCountOutputTypeSelect, Prisma.MaintenanceCountOutputTypeSelect> = z.object({
  files: z.boolean().optional(),
  protocols: z.boolean().optional(),
  auditLogs: z.boolean().optional()
}).strict();
export const MaintenanceCountOutputTypeSelectObjectZodSchema = z.object({
  files: z.boolean().optional(),
  protocols: z.boolean().optional(),
  auditLogs: z.boolean().optional()
}).strict();
