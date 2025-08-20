import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateManyEquipmentInputObjectSchema } from './MaintenanceCreateManyEquipmentInput.schema'

export const MaintenanceCreateManyEquipmentInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceCreateManyEquipmentInputEnvelope, Prisma.MaintenanceCreateManyEquipmentInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceCreateManyEquipmentInputObjectSchema), z.lazy(() => MaintenanceCreateManyEquipmentInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceCreateManyEquipmentInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceCreateManyEquipmentInputObjectSchema), z.lazy(() => MaintenanceCreateManyEquipmentInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
