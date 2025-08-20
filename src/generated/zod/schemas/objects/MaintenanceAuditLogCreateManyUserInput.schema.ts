import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAuditLogCreateManyUserInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogCreateManyUserInput, Prisma.MaintenanceAuditLogCreateManyUserInput> = z.object({
  id: z.string().optional(),
  action: z.string(),
  oldValue: z.string().nullish(),
  newValue: z.string().nullish(),
  description: z.string().nullish(),
  createdAt: z.date().optional(),
  maintenanceId: z.string()
}).strict();
export const MaintenanceAuditLogCreateManyUserInputObjectZodSchema = z.object({
  id: z.string().optional(),
  action: z.string(),
  oldValue: z.string().nullish(),
  newValue: z.string().nullish(),
  description: z.string().nullish(),
  createdAt: z.date().optional(),
  maintenanceId: z.string()
}).strict();
