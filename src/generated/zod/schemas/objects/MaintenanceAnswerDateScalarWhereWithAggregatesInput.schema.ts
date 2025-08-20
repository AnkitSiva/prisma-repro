import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { DateTimeWithAggregatesFilterObjectSchema } from './DateTimeWithAggregatesFilter.schema';
import { StringWithAggregatesFilterObjectSchema } from './StringWithAggregatesFilter.schema'

export const MaintenanceAnswerDateScalarWhereWithAggregatesInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateScalarWhereWithAggregatesInput, Prisma.MaintenanceAnswerDateScalarWhereWithAggregatesInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerDateScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceAnswerDateScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerDateScalarWhereWithAggregatesInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerDateScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceAnswerDateScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  value: z.union([z.lazy(() => DateTimeWithAggregatesFilterObjectSchema), z.date()]).optional(),
  protocolId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional()
}).strict();
export const MaintenanceAnswerDateScalarWhereWithAggregatesInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerDateScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceAnswerDateScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerDateScalarWhereWithAggregatesInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerDateScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceAnswerDateScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  value: z.union([z.lazy(() => DateTimeWithAggregatesFilterObjectSchema), z.date()]).optional(),
  protocolId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional()
}).strict();
