import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerTextProtocolIdQuestionIdCompoundUniqueInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextProtocolIdQuestionIdCompoundUniqueInput, Prisma.MaintenanceAnswerTextProtocolIdQuestionIdCompoundUniqueInput> = z.object({
  protocolId: z.string(),
  questionId: z.string()
}).strict();
export const MaintenanceAnswerTextProtocolIdQuestionIdCompoundUniqueInputObjectZodSchema = z.object({
  protocolId: z.string(),
  questionId: z.string()
}).strict();
