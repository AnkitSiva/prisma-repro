import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema'

export const MaintenanceCreateManyInputObjectSchema: z.ZodType<Prisma.MaintenanceCreateManyInput, Prisma.MaintenanceCreateManyInput> = z.object({
  id: z.string().optional(),
  scheduledAt: z.date().nullish(),
  completedAt: z.date().nullish(),
  status: MaintenanceStatusSchema.optional(),
  notes: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipmentId: z.string(),
  maintenanceTypeId: z.string(),
  assignedToId: z.string().nullish()
}).strict();
export const MaintenanceCreateManyInputObjectZodSchema = z.object({
  id: z.string().optional(),
  scheduledAt: z.date().nullish(),
  completedAt: z.date().nullish(),
  status: MaintenanceStatusSchema.optional(),
  notes: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  equipmentId: z.string(),
  maintenanceTypeId: z.string(),
  assignedToId: z.string().nullish()
}).strict();
