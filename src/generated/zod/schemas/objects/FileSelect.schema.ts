import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentArgsObjectSchema } from './EquipmentArgs.schema';
import { MaintenanceArgsObjectSchema } from './MaintenanceArgs.schema'

export const FileSelectObjectSchema: z.ZodType<Prisma.FileSelect, Prisma.FileSelect> = z.object({
  id: z.boolean().optional(),
  filename: z.boolean().optional(),
  originalName: z.boolean().optional(),
  url: z.boolean().optional(),
  type: z.boolean().optional(),
  size: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentArgsObjectSchema)]).optional(),
  equipmentId: z.boolean().optional(),
  maintenance: z.union([z.boolean(), z.lazy(() => MaintenanceArgsObjectSchema)]).optional(),
  maintenanceId: z.boolean().optional()
}).strict();
export const FileSelectObjectZodSchema = z.object({
  id: z.boolean().optional(),
  filename: z.boolean().optional(),
  originalName: z.boolean().optional(),
  url: z.boolean().optional(),
  type: z.boolean().optional(),
  size: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentArgsObjectSchema)]).optional(),
  equipmentId: z.boolean().optional(),
  maintenance: z.union([z.boolean(), z.lazy(() => MaintenanceArgsObjectSchema)]).optional(),
  maintenanceId: z.boolean().optional()
}).strict();
