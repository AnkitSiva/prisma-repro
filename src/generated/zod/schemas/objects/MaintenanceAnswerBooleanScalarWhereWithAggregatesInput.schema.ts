import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { BoolWithAggregatesFilterObjectSchema } from './BoolWithAggregatesFilter.schema';
import { StringWithAggregatesFilterObjectSchema } from './StringWithAggregatesFilter.schema'

export const MaintenanceAnswerBooleanScalarWhereWithAggregatesInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanScalarWhereWithAggregatesInput, Prisma.MaintenanceAnswerBooleanScalarWhereWithAggregatesInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerBooleanScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerBooleanScalarWhereWithAggregatesInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerBooleanScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  value: z.union([z.lazy(() => BoolWithAggregatesFilterObjectSchema), z.boolean()]).optional(),
  protocolId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional()
}).strict();
export const MaintenanceAnswerBooleanScalarWhereWithAggregatesInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerBooleanScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerBooleanScalarWhereWithAggregatesInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerBooleanScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  value: z.union([z.lazy(() => BoolWithAggregatesFilterObjectSchema), z.boolean()]).optional(),
  protocolId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional()
}).strict();
