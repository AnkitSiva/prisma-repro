import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { EquipmentArgsObjectSchema } from './EquipmentArgs.schema';
import { MaintenanceArgsObjectSchema } from './MaintenanceArgs.schema'

export const FileIncludeObjectSchema: z.ZodType<Prisma.FileInclude, Prisma.FileInclude> = z.object({
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentArgsObjectSchema)]).optional(),
  maintenance: z.union([z.boolean(), z.lazy(() => MaintenanceArgsObjectSchema)]).optional()
}).strict();
export const FileIncludeObjectZodSchema = z.object({
  equipment: z.union([z.boolean(), z.lazy(() => EquipmentArgsObjectSchema)]).optional(),
  maintenance: z.union([z.boolean(), z.lazy(() => MaintenanceArgsObjectSchema)]).optional()
}).strict();
