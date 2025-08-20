import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema'

export const MaintenanceCreateManyEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceCreateManyEquipmentInput, Prisma.MaintenanceCreateManyEquipmentInput> = z.object({
  id: z.string().optional(),
  scheduledAt: z.date().nullish(),
  completedAt: z.date().nullish(),
  status: MaintenanceStatusSchema.optional(),
  notes: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceTypeId: z.string(),
  assignedToId: z.string().nullish()
}).strict();
export const MaintenanceCreateManyEquipmentInputObjectZodSchema = z.object({
  id: z.string().optional(),
  scheduledAt: z.date().nullish(),
  completedAt: z.date().nullish(),
  status: MaintenanceStatusSchema.optional(),
  notes: z.string().nullish(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  maintenanceTypeId: z.string(),
  assignedToId: z.string().nullish()
}).strict();
