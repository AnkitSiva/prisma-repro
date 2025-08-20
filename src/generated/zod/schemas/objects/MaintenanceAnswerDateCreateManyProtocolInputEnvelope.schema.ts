import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateCreateManyProtocolInputObjectSchema } from './MaintenanceAnswerDateCreateManyProtocolInput.schema'

export const MaintenanceAnswerDateCreateManyProtocolInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateCreateManyProtocolInputEnvelope, Prisma.MaintenanceAnswerDateCreateManyProtocolInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceAnswerDateCreateManyProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateManyProtocolInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceAnswerDateCreateManyProtocolInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceAnswerDateCreateManyProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateManyProtocolInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
