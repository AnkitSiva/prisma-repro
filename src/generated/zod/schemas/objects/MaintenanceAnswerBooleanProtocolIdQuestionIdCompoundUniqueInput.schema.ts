import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerBooleanProtocolIdQuestionIdCompoundUniqueInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanProtocolIdQuestionIdCompoundUniqueInput, Prisma.MaintenanceAnswerBooleanProtocolIdQuestionIdCompoundUniqueInput> = z.object({
  protocolId: z.string(),
  questionId: z.string()
}).strict();
export const MaintenanceAnswerBooleanProtocolIdQuestionIdCompoundUniqueInputObjectZodSchema = z.object({
  protocolId: z.string(),
  questionId: z.string()
}).strict();
