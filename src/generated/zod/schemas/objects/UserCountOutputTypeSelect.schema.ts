import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const UserCountOutputTypeSelectObjectSchema: z.ZodType<Prisma.UserCountOutputTypeSelect, Prisma.UserCountOutputTypeSelect> = z.object({
  accounts: z.boolean().optional(),
  sessions: z.boolean().optional(),
  assignedMaintenances: z.boolean().optional(),
  createdProtocols: z.boolean().optional(),
  maintenanceAuditLogs: z.boolean().optional()
}).strict();
export const UserCountOutputTypeSelectObjectZodSchema = z.object({
  accounts: z.boolean().optional(),
  sessions: z.boolean().optional(),
  assignedMaintenances: z.boolean().optional(),
  createdProtocols: z.boolean().optional(),
  maintenanceAuditLogs: z.boolean().optional()
}).strict();
