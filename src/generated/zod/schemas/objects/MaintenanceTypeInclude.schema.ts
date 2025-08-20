import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentArgsObjectSchema } from './EquipmentArgs.schema';
import { MaintenanceQuestionFindManySchema } from '../findManyMaintenanceQuestion.schema';
import { MaintenanceFindManySchema } from '../findManyMaintenance.schema';
import { MaintenanceTypeCountOutputTypeArgsObjectSchema } from './MaintenanceTypeCountOutputTypeArgs.schema'

export const MaintenanceTypeIncludeObjectSchema: z.ZodType<Prisma.MaintenanceTypeInclude, Prisma.MaintenanceTypeInclude> = z.object({
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentArgsObjectSchema)]).optional(),
  questions: z.union([z.boolean(), z.lazy(() => MaintenanceQuestionFindManySchema)]).optional(),
  maintenances: z.union([z.boolean(), z.lazy(() => MaintenanceFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceTypeCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
export const MaintenanceTypeIncludeObjectZodSchema = z.object({
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentArgsObjectSchema)]).optional(),
  questions: z.union([z.boolean(), z.lazy(() => MaintenanceQuestionFindManySchema)]).optional(),
  maintenances: z.union([z.boolean(), z.lazy(() => MaintenanceFindManySchema)]).optional(),
  _count: z.union([z.boolean(), z.lazy(() => MaintenanceTypeCountOutputTypeArgsObjectSchema)]).optional()
}).strict();
