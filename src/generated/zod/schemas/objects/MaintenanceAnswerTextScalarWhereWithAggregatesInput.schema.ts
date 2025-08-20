import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringWithAggregatesFilterObjectSchema } from './StringWithAggregatesFilter.schema'

export const MaintenanceAnswerTextScalarWhereWithAggregatesInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextScalarWhereWithAggregatesInput, Prisma.MaintenanceAnswerTextScalarWhereWithAggregatesInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerTextScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceAnswerTextScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerTextScalarWhereWithAggregatesInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerTextScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceAnswerTextScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  value: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  protocolId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional()
}).strict();
export const MaintenanceAnswerTextScalarWhereWithAggregatesInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerTextScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceAnswerTextScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerTextScalarWhereWithAggregatesInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerTextScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceAnswerTextScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  value: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  protocolId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional()
}).strict();
