import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolArgsObjectSchema } from './MaintenanceProtocolArgs.schema';
import { MaintenanceQuestionArgsObjectSchema } from './MaintenanceQuestionArgs.schema'

export const MaintenanceAnswerTextSelectObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextSelect, Prisma.MaintenanceAnswerTextSelect> = z.object({
  id: z.boolean().optional(),
  value: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  protocol: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolArgsObjectSchema)]).optional(),
  protocolId: z.boolean().optional(),
  question: z.union([z.boolean(), z.lazy(() => MaintenanceQuestionArgsObjectSchema)]).optional(),
  questionId: z.boolean().optional()
}).strict();
export const MaintenanceAnswerTextSelectObjectZodSchema = z.object({
  id: z.boolean().optional(),
  value: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  protocol: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolArgsObjectSchema)]).optional(),
  protocolId: z.boolean().optional(),
  question: z.union([z.boolean(), z.lazy(() => MaintenanceQuestionArgsObjectSchema)]).optional(),
  questionId: z.boolean().optional()
}).strict();
