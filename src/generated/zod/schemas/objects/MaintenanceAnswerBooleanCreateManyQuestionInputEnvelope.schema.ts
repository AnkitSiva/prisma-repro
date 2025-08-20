import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanCreateManyQuestionInputObjectSchema } from './MaintenanceAnswerBooleanCreateManyQuestionInput.schema'

export const MaintenanceAnswerBooleanCreateManyQuestionInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanCreateManyQuestionInputEnvelope, Prisma.MaintenanceAnswerBooleanCreateManyQuestionInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateManyQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateManyQuestionInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceAnswerBooleanCreateManyQuestionInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceAnswerBooleanCreateManyQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanCreateManyQuestionInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
