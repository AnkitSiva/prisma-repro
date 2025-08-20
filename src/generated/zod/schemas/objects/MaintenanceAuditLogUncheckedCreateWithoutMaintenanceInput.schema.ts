import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInput, Prisma.MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInput> = z.object({
  id: z.string().optional(),
  action: z.string(),
  oldValue: z.string().nullish(),
  newValue: z.string().nullish(),
  description: z.string().nullish(),
  createdAt: z.date().optional(),
  userId: z.string()
}).strict();
export const MaintenanceAuditLogUncheckedCreateWithoutMaintenanceInputObjectZodSchema = z.object({
  id: z.string().optional(),
  action: z.string(),
  oldValue: z.string().nullish(),
  newValue: z.string().nullish(),
  description: z.string().nullish(),
  createdAt: z.date().optional(),
  userId: z.string()
}).strict();
