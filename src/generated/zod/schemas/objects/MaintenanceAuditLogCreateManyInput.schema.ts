import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAuditLogCreateManyInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogCreateManyInput, Prisma.MaintenanceAuditLogCreateManyInput> = z.object({
  id: z.string().optional(),
  action: z.string(),
  oldValue: z.string().nullish(),
  newValue: z.string().nullish(),
  description: z.string().nullish(),
  createdAt: z.date().optional(),
  maintenanceId: z.string(),
  userId: z.string()
}).strict();
export const MaintenanceAuditLogCreateManyInputObjectZodSchema = z.object({
  id: z.string().optional(),
  action: z.string(),
  oldValue: z.string().nullish(),
  newValue: z.string().nullish(),
  description: z.string().nullish(),
  createdAt: z.date().optional(),
  maintenanceId: z.string(),
  userId: z.string()
}).strict();
