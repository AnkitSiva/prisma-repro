import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringWithAggregatesFilterObjectSchema } from './StringWithAggregatesFilter.schema';
import { EnumQuestionTypeWithAggregatesFilterObjectSchema } from './EnumQuestionTypeWithAggregatesFilter.schema';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { BoolWithAggregatesFilterObjectSchema } from './BoolWithAggregatesFilter.schema';
import { IntWithAggregatesFilterObjectSchema } from './IntWithAggregatesFilter.schema'

export const MaintenanceQuestionScalarWhereWithAggregatesInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionScalarWhereWithAggregatesInput, Prisma.MaintenanceQuestionScalarWhereWithAggregatesInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceQuestionScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceQuestionScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceQuestionScalarWhereWithAggregatesInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceQuestionScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceQuestionScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  text: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  type: z.union([z.lazy(() => EnumQuestionTypeWithAggregatesFilterObjectSchema), QuestionTypeSchema]).optional(),
  required: z.union([z.lazy(() => BoolWithAggregatesFilterObjectSchema), z.boolean()]).optional(),
  order: z.union([z.lazy(() => IntWithAggregatesFilterObjectSchema), z.number().int()]).optional(),
  maintenanceTypeId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional()
}).strict();
export const MaintenanceQuestionScalarWhereWithAggregatesInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceQuestionScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceQuestionScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceQuestionScalarWhereWithAggregatesInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceQuestionScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => MaintenanceQuestionScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  text: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  type: z.union([z.lazy(() => EnumQuestionTypeWithAggregatesFilterObjectSchema), QuestionTypeSchema]).optional(),
  required: z.union([z.lazy(() => BoolWithAggregatesFilterObjectSchema), z.boolean()]).optional(),
  order: z.union([z.lazy(() => IntWithAggregatesFilterObjectSchema), z.number().int()]).optional(),
  maintenanceTypeId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional()
}).strict();
