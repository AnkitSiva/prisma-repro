import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolCreateManyMaintenanceInputObjectSchema } from './MaintenanceProtocolCreateManyMaintenanceInput.schema'

export const MaintenanceProtocolCreateManyMaintenanceInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceProtocolCreateManyMaintenanceInputEnvelope, Prisma.MaintenanceProtocolCreateManyMaintenanceInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceProtocolCreateManyMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateManyMaintenanceInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceProtocolCreateManyMaintenanceInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceProtocolCreateManyMaintenanceInputObjectSchema), z.lazy(() => MaintenanceProtocolCreateManyMaintenanceInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
