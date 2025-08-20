import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAuditLogCreateManyUserInputObjectSchema } from './MaintenanceAuditLogCreateManyUserInput.schema'

export const MaintenanceAuditLogCreateManyUserInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceAuditLogCreateManyUserInputEnvelope, Prisma.MaintenanceAuditLogCreateManyUserInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceAuditLogCreateManyUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateManyUserInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceAuditLogCreateManyUserInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceAuditLogCreateManyUserInputObjectSchema), z.lazy(() => MaintenanceAuditLogCreateManyUserInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
