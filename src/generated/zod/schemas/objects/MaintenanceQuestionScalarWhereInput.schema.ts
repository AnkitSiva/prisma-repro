import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { EnumQuestionTypeFilterObjectSchema } from './EnumQuestionTypeFilter.schema';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { BoolFilterObjectSchema } from './BoolFilter.schema';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema'

export const MaintenanceQuestionScalarWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionScalarWhereInput, Prisma.MaintenanceQuestionScalarWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema), z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema), z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  text: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  type: z.union([z.lazy(() => EnumQuestionTypeFilterObjectSchema), QuestionTypeSchema]).optional(),
  required: z.union([z.lazy(() => BoolFilterObjectSchema), z.boolean()]).optional(),
  order: z.union([z.lazy(() => IntFilterObjectSchema), z.number().int()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  maintenanceTypeId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
export const MaintenanceQuestionScalarWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema), z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema), z.lazy(() => MaintenanceQuestionScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  text: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  type: z.union([z.lazy(() => EnumQuestionTypeFilterObjectSchema), QuestionTypeSchema]).optional(),
  required: z.union([z.lazy(() => BoolFilterObjectSchema), z.boolean()]).optional(),
  order: z.union([z.lazy(() => IntFilterObjectSchema), z.number().int()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.date()]).optional(),
  maintenanceTypeId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional()
}).strict();
