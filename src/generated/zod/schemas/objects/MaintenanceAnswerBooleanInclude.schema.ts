import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { MaintenanceProtocolArgsObjectSchema } from './MaintenanceProtocolArgs.schema';
import { MaintenanceQuestionArgsObjectSchema } from './MaintenanceQuestionArgs.schema'

export const MaintenanceAnswerBooleanIncludeObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanInclude, Prisma.MaintenanceAnswerBooleanInclude> = z.object({
  protocol: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolArgsObjectSchema)]).optional(),
  question: z.union([z.boolean(), z.lazy(() => MaintenanceQuestionArgsObjectSchema)]).optional()
}).strict();
export const MaintenanceAnswerBooleanIncludeObjectZodSchema = z.object({
  protocol: z.union([z.boolean(), z.lazy(() => MaintenanceProtocolArgsObjectSchema)]).optional(),
  question: z.union([z.boolean(), z.lazy(() => MaintenanceQuestionArgsObjectSchema)]).optional()
}).strict();
