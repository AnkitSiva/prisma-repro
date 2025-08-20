import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const EquipmentCountOutputTypeSelectObjectSchema: z.ZodType<Prisma.EquipmentCountOutputTypeSelect, Prisma.EquipmentCountOutputTypeSelect> = z.object({
  files: z.boolean().optional(),
  maintenances: z.boolean().optional(),
  maintenanceTypes: z.boolean().optional()
}).strict();
export const EquipmentCountOutputTypeSelectObjectZodSchema = z.object({
  files: z.boolean().optional(),
  maintenances: z.boolean().optional(),
  maintenanceTypes: z.boolean().optional()
}).strict();
