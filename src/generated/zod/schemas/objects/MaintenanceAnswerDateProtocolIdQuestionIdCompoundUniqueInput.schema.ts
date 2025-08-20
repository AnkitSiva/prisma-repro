import { z } from 'zod';
import type { Prisma } from '../../../prisma';


export const MaintenanceAnswerDateProtocolIdQuestionIdCompoundUniqueInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateProtocolIdQuestionIdCompoundUniqueInput, Prisma.MaintenanceAnswerDateProtocolIdQuestionIdCompoundUniqueInput> = z.object({
  protocolId: z.string(),
  questionId: z.string()
}).strict();
export const MaintenanceAnswerDateProtocolIdQuestionIdCompoundUniqueInputObjectZodSchema = z.object({
  protocolId: z.string(),
  questionId: z.string()
}).strict();
