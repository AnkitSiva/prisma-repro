import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceTypeCountOutputTypeSelectObjectSchema: z.ZodType<Prisma.MaintenanceTypeCountOutputTypeSelect, Prisma.MaintenanceTypeCountOutputTypeSelect> = z.object({
  questions: z.boolean().optional(),
  maintenances: z.boolean().optional()
}).strict();
export const MaintenanceTypeCountOutputTypeSelectObjectZodSchema = z.object({
  questions: z.boolean().optional(),
  maintenances: z.boolean().optional()
}).strict();
