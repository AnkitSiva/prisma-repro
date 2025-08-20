import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanCreateManyProtocolInputObjectSchema } from './MaintenanceAnswerBooleanCreateManyProtocolInput.schema'

export const MaintenanceAnswerBooleanCreateManyProtocolInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanCreateManyProtocolInputEnvelope, Prisma.MaintenanceAnswerBooleanCreateManyProtocolInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateManyProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateManyProtocolInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceAnswerBooleanCreateManyProtocolInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateManyProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateManyProtocolInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
