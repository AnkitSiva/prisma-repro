import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceStatusSchema } from '../enums/MaintenanceStatus.schema'

export const EnumMaintenanceStatusFieldUpdateOperationsInputObjectSchema: z.ZodType<Prisma.EnumMaintenanceStatusFieldUpdateOperationsInput, Prisma.EnumMaintenanceStatusFieldUpdateOperationsInput> = z.object({
  set: MaintenanceStatusSchema.optional()
}).strict();
export const EnumMaintenanceStatusFieldUpdateOperationsInputObjectZodSchema = z.object({
  set: MaintenanceStatusSchema.optional()
}).strict();
