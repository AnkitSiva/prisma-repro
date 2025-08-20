import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogCreateManyMaintenanceInputObjectSchema } from './MaintenanceAuditLogCreateManyMaintenanceInput.schema'

export const MaintenanceAuditLogCreateManyMaintenanceInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogCreateManyMaintenanceInputEnvelope, Prisma.MaintenanceAuditLogCreateManyMaintenanceInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceAuditLogCreateManyMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateManyMaintenanceInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceAuditLogCreateManyMaintenanceInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceAuditLogCreateManyMaintenanceInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateManyMaintenanceInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
