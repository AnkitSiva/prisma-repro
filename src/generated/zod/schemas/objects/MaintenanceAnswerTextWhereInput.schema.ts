import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { MaintenanceProtocolScalarRelationFilterObjectSchema } from './MaintenanceProtocolScalarRelationFilter.schema';
import { MaintenanceProtocolWhereInputObjectSchema } from './MaintenanceProtocolWhereInput.schema';
import { MaintenanceQuestionScalarRelationFilterObjectSchema } from './MaintenanceQuestionScalarRelationFilter.schema';
import { MaintenanceQuestionWhereInputObjectSchema } from './MaintenanceQuestionWhereInput.schema'

export const MaintenanceAnswerTextWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextWhereInput, Prisma.MaintenanceAnswerTextWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema).array()]).optional(),
  value: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  protocolId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  protocol: z.union([z.lazy(() => MaintenanceProtocolScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceProtocolWhereInputObjectSchema)]).optional(),
  question: z.union([z.lazy(() => MaintenanceQuestionScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceQuestionWhereInputObjectSchema)]).optional()
}).strict();
export const MaintenanceAnswerTextWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerTextWhereInputObjectSchema).array()]).optional(),
  value: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  protocolId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  protocol: z.union([z.lazy(() => MaintenanceProtocolScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceProtocolWhereInputObjectSchema)]).optional(),
  question: z.union([z.lazy(() => MaintenanceQuestionScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceQuestionWhereInputObjectSchema)]).optional()
}).strict();
