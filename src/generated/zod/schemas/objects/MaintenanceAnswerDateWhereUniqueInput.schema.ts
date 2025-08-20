import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceAnswerDateProtocolIdQuestionIdCompoundUniqueInputObjectSchema } from './MaintenanceAnswerDateProtocolIdQuestionIdCompoundUniqueInput.schema'

export const MaintenanceAnswerDateWhereUniqueInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateWhereUniqueInput, Prisma.MaintenanceAnswerDateWhereUniqueInput> = z.object({
  id: z.string(),
  protocolId_questionId: z.lazy(() => MaintenanceAnswerDateProtocolIdQuestionIdCompoundUniqueInputObjectSchema)
}).strict();
export const MaintenanceAnswerDateWhereUniqueInputObjectZodSchema = z.object({
  id: z.string(),
  protocolId_questionId: z.lazy(() => MaintenanceAnswerDateProtocolIdQuestionIdCompoundUniqueInputObjectSchema)
}).strict();
