import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextCreateManyProtocolInputObjectSchema } from './MaintenanceAnswerTextCreateManyProtocolInput.schema'

export const MaintenanceAnswerTextCreateManyProtocolInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextCreateManyProtocolInputEnvelope, Prisma.MaintenanceAnswerTextCreateManyProtocolInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceAnswerTextCreateManyProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateManyProtocolInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceAnswerTextCreateManyProtocolInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceAnswerTextCreateManyProtocolInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateManyProtocolInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
