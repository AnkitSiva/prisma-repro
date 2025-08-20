import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { BoolFilterObjectSchema } from './BoolFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema'

export const MaintenanceAnswerBooleanScalarWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceAnswerBooleanScalarWhereInput, Prisma.MaintenanceAnswerBooleanScalarWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  value: z.union([z.lazy(() => BoolFilterObjectSchema), z.boolean()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  protocolId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
export const MaintenanceAnswerBooleanScalarWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema), z.lazy(() => MaintenanceAnswerBooleanScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  value: z.union([z.lazy(() => BoolFilterObjectSchema), z.boolean()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  protocolId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  questionId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
