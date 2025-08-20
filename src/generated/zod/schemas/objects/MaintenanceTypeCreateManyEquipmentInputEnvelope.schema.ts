import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceTypeCreateManyEquipmentInputObjectSchema } from './MaintenanceTypeCreateManyEquipmentInput.schema'

export const MaintenanceTypeCreateManyEquipmentInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceTypeCreateManyEquipmentInputEnvelope, Prisma.MaintenanceTypeCreateManyEquipmentInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceTypeCreateManyEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeCreateManyEquipmentInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceTypeCreateManyEquipmentInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceTypeCreateManyEquipmentInputObjectSchema), z.lazy(() => MaintenanceTypeCreateManyEquipmentInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
