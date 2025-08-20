import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerTextProtocolIdQuestionIdCompoundUniqueInputObjectSchema } from './MaintenanceAnswerTextProtocolIdQuestionIdCompoundUniqueInput.schema'

export const MaintenanceAnswerTextWhereUniqueInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextWhereUniqueInput, Prisma.MaintenanceAnswerTextWhereUniqueInput> = z.object({
  id: z.string(),
  protocolId_questionId: z.lazy(() => MaintenanceAnswerTextProtocolIdQuestionIdCompoundUniqueInputObjectSchema)
}).strict();
export const MaintenanceAnswerTextWhereUniqueInputObjectZodSchema = z.object({
  id: z.string(),
  protocolId_questionId: z.lazy(() => MaintenanceAnswerTextProtocolIdQuestionIdCompoundUniqueInputObjectSchema)
}).strict();
