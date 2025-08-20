import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentArgsObjectSchema } from './EquipmentArgs.schema';
import { MaintenanceQuestionFindManySchema } from '../findManyMaintenanceQuestion.schema';
import { MaintenanceFindManySchema } from '../findManyMaintenance.schema';
import { MaintenanceTypeCountOutputTypeArgsObjectSchema } from './MaintenanceTypeCountOutputTypeArgs.schema'

export const MaintenanceTypeSelectObjectSchema: z.ZodType<Prisma.MaintenanceTypeSelect, Prisma.MaintenanceTypeSelect> = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  description: z.boolean().optional(),
  intervalType: z.boolean().optional(),
  intervalValue: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentArgsObjectSchema)]).optional(),
  equipmentId: z.boolean().optional(),
  questions: z.union([z.boolean(), z.lazy(() => MaintenanceQuestionFindManySchema)]).optional(),
  maintenances: z.union([z.boolean(), z.lazy(() => MaintenanceFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceTypeCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const MaintenanceTypeSelectObjectZodSchema = z.object({
  id: z.boolean().optional(),
  name: z.boolean().optional(),
  description: z.boolean().optional(),
  intervalType: z.boolean().optional(),
  intervalValue: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentArgsObjectSchema)]).optional(),
  equipmentId: z.boolean().optional(),
  questions: z.union([z.boolean(), z.lazy(() => MaintenanceQuestionFindManySchema)]).optional(),
  maintenances: z.union([z.boolean(), z.lazy(() => MaintenanceFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceTypeCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
