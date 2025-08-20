import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { BoolFilterObjectSchema } from './BoolFilter.schema';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { MaintenanceProtocolScalarRelationFilterObjectSchema } from './MaintenanceProtocolScalarRelationFilter.schema';
import { MaintenanceProtocolWhereInputObjectSchema } from './MaintenanceProtocolWhereInput.schema';
import { MaintenanceQuestionScalarRelationFilterObjectSchema } from './MaintenanceQuestionScalarRelationFilter.schema';
import { MaintenanceQuestionWhereInputObjectSchema } from './MaintenanceQuestionWhereInput.schema'

export const MaintenanceAnswerBooleanWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanWhereInput, Prisma.MaintenanceAnswerBooleanWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema).array()]).optional(),
  value: z.union([z.lazy(() => BoolFilterObjectSchema), z.boolean()]).optional(),
  protocolId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  protocol: z.union([z.lazy(() => MaintenanceProtocolScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceProtocolWhereInputObjectSchema)]).optional(),
  question: z.union([z.lazy(() => MaintenanceQuestionScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceQuestionWhereInputObjectSchema)]).optional()
}).strict();
export const MaintenanceAnswerBooleanWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanWhereInputObjectSchema).array()]).optional(),
  value: z.union([z.lazy(() => BoolFilterObjectSchema), z.boolean()]).optional(),
  protocolId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  protocol: z.union([z.lazy(() => MaintenanceProtocolScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceProtocolWhereInputObjectSchema)]).optional(),
  question: z.union([z.lazy(() => MaintenanceQuestionScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceQuestionWhereInputObjectSchema)]).optional()
}).strict();
