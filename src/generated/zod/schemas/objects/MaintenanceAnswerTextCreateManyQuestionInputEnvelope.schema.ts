import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextCreateManyQuestionInputObjectSchema } from './MaintenanceAnswerTextCreateManyQuestionInput.schema'

export const MaintenanceAnswerTextCreateManyQuestionInputEnvelopeObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextCreateManyQuestionInputEnvelope, Prisma.MaintenanceAnswerTextCreateManyQuestionInputEnvelope> = z.object({
  data: z.union([z.lazy(() => MaintenanceAnswerTextCreateManyQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateManyQuestionInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const MaintenanceAnswerTextCreateManyQuestionInputEnvelopeObjectZodSchema = z.object({
  data: z.union([z.lazy(() => MaintenanceAnswerTextCreateManyQuestionInputObjectSchema), z.lazy(() => MaintenanceAnswerTextCreateManyQuestionInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
