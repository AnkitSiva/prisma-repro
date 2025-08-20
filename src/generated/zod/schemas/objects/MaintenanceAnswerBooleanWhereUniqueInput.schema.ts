import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerBooleanProtocolIdQuestionIdCompoundUniqueInputObjectSchema } from './MaintenanceAnswerBooleanProtocolIdQuestionIdCompoundUniqueInput.schema'

export const MaintenanceAnswerBooleanWhereUniqueInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanWhereUniqueInput, Prisma.MaintenanceAnswerBooleanWhereUniqueInput> = z.object({
  id: z.string(),
  protocolId_questionId: z.lazy(() => MaintenanceAnswerBooleanProtocolIdQuestionIdCompoundUniqueInputObjectSchema)
}).strict();
export const MaintenanceAnswerBooleanWhereUniqueInputObjectZodSchema = z.object({
  id: z.string(),
  protocolId_questionId: z.lazy(() => MaintenanceAnswerBooleanProtocolIdQuestionIdCompoundUniqueInputObjectSchema)
}).strict();
