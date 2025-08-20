import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceCreateManyMaintenanceTypeInputObjectSchema } from './MaintenanceCreateManyMaintenanceTypeInput.schema'

export const MaintenanceCreateManyMaintenanceTypeInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceCreateManyMaintenanceTypeInputEnvelope, Prisma.MaintenanceCreateManyMaintenanceTypeInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceCreateManyMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceCreateManyMaintenanceTypeInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceCreateManyMaintenanceTypeInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceCreateManyMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceCreateManyMaintenanceTypeInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
