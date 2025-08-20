import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceQuestionCreateManyMaintenanceTypeInputObjectSchema } from './MaintenanceQuestionCreateManyMaintenanceTypeInput.schema'

export const MaintenanceQuestionCreateManyMaintenanceTypeInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceQuestionCreateManyMaintenanceTypeInputEnvelope, Prisma.MaintenanceQuestionCreateManyMaintenanceTypeInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceQuestionCreateManyMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionCreateManyMaintenanceTypeInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceQuestionCreateManyMaintenanceTypeInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceQuestionCreateManyMaintenanceTypeInputObjectSchema), z.lazy(() => MaintenanceQuestionCreateManyMaintenanceTypeInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
