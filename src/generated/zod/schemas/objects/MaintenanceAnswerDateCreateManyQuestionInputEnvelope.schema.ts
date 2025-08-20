import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateCreateManyQuestionInputObjectSchema } from './MaintenanceAnswerDateCreateManyQuestionInput.schema'

export const MaintenanceAnswerDateCreateManyQuestionInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateCreateManyQuestionInputEnvelope, Prisma.MaintenanceAnswerDateCreateManyQuestionInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceAnswerDateCreateManyQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateManyQuestionInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceAnswerDateCreateManyQuestionInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceAnswerDateCreateManyQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerDateCreateManyQuestionInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
