import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema'

export const MaintenanceAnswerDateScalarWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerDateScalarWhereInput, Prisma.MaintenanceAnswerDateScalarWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  value: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  protocolId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
export const MaintenanceAnswerDateScalarWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerDateScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  value: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  protocolId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
