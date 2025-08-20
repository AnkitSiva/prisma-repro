import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { IntervalTypeSchema } from '../enums/IntervalType.schema'

export const MaintenanceTypeCreateManyEquipmentInputObjectSchema: z.ZodType<Prisma.MaintenanceTypeCreateManyEquipmentInput, Prisma.MaintenanceTypeCreateManyEquipmentInput> = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional()
}).strict();
export const MaintenanceTypeCreateManyEquipmentInputObjectZodSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string().nullish(),
  intervalType: IntervalTypeSchema,
  intervalValue: z.number().int(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional()
}).strict();
