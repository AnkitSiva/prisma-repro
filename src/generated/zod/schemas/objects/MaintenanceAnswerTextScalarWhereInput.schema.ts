import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema'

export const MaintenanceAnswerTextScalarWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerTextScalarWhereInput, Prisma.MaintenanceAnswerTextScalarWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  value: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  protocolId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
export const MaintenanceAnswerTextScalarWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerTextScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  value: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  protocolId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
