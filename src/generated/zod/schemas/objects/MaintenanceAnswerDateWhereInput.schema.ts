import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { MaintenanceProtocolScalarRelationFilterObjectSchema } from './MaintenanceProtocolScalarRelationFilter.schema';
import { MaintenanceProtocolWhereInputObjectSchema } from './MaintenanceProtocolWhereInput.schema';
import { MaintenanceQuestionScalarRelationFilterObjectSchema } from './MaintenanceQuestionScalarRelationFilter.schema';
import { MaintenanceQuestionWhereInputObjectSchema } from './MaintenanceQuestionWhereInput.schema'

export const MaintenanceAnswerDateWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateWhereInput, Prisma.MaintenanceAnswerDateWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema).array()]).optional(),
  value: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  protocolId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  protocol: z.union([z.lazy(() => MaintenanceProtocolScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceProtocolWhereInputObjectSchema)]).optional(),
  question: z.union([z.lazy(() => MaintenanceQuestionScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceQuestionWhereInputObjectSchema)]).optional()
}).strict();
export const MaintenanceAnswerDateWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerDateWhereInputObjectSchema).array()]).optional(),
  value: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  protocolId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  protocol: z.union([z.lazy(() => MaintenanceProtocolScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceProtocolWhereInputObjectSchema)]).optional(),
  question: z.union([z.lazy(() => MaintenanceQuestionScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceQuestionWhereInputObjectSchema)]).optional()
}).strict();
