import { z } from 'zod';
import type { Prisma } from '../../../prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { EnumQuestionTypeFilterObjectSchema } from './EnumQuestionTypeFilter.schema';
import { QuestionTypeSchema } from '../enums/QuestionType.schema';
import { BoolFilterObjectSchema } from './BoolFilter.schema';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { MaintenanceTypeScalarRelationFilterObjectSchema } from './MaintenanceTypeScalarRelationFilter.schema';
import { MaintenanceTypeWhereInputObjectSchema } from './MaintenanceTypeWhereInput.schema';
import { MaintenanceAnswerBooleanListRelationFilterObjectSchema } from './MaintenanceAnswerBooleanListRelationFilter.schema';
import { MaintenanceAnswerTextListRelationFilterObjectSchema } from './MaintenanceAnswerTextListRelationFilter.schema';
import { MaintenanceAnswerDateListRelationFilterObjectSchema } from './MaintenanceAnswerDateListRelationFilter.schema'

export const MaintenanceQuestionWhereInputObjectSchema: z.ZodType<Prisma.MaintenanceQuestionWhereInput, Prisma.MaintenanceQuestionWhereInput> = z.object({
  AND: z.union([z.lazy(() => MaintenanceQuestionWhereInputObjectSchema), z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceQuestionWhereInputObjectSchema), z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).array()]).optional(),
  text: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  type: z.union([z.lazy(() => EnumQuestionTypeFilterObjectSchema), QuestionTypeSchema]).optional(),
  required: z.union([z.lazy(() => BoolFilterObjectSchema), z.boolean()]).optional(),
  order: z.union([z.lazy(() => IntFilterObjectSchema), z.number().int()]).optional(),
  maintenanceTypeId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  maintenanceType: z.union([z.lazy(() => MaintenanceTypeScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceTypeWhereInputObjectSchema)]).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanListRelationFilterObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextListRelationFilterObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateListRelationFilterObjectSchema).optional()
}).strict();
export const MaintenanceQuestionWhereInputObjectZodSchema = z.object({
  AND: z.union([z.lazy(() => MaintenanceQuestionWhereInputObjectSchema), z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => MaintenanceQuestionWhereInputObjectSchema), z.lazy(() => MaintenanceQuestionWhereInputObjectSchema).array()]).optional(),
  text: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  type: z.union([z.lazy(() => EnumQuestionTypeFilterObjectSchema), QuestionTypeSchema]).optional(),
  required: z.union([z.lazy(() => BoolFilterObjectSchema), z.boolean()]).optional(),
  order: z.union([z.lazy(() => IntFilterObjectSchema), z.number().int()]).optional(),
  maintenanceTypeId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  maintenanceType: z.union([z.lazy(() => MaintenanceTypeScalarRelationFilterObjectSchema), z.lazy(() => MaintenanceTypeWhereInputObjectSchema)]).optional(),
  booleanAnswers: z.lazy(() => MaintenanceAnswerBooleanListRelationFilterObjectSchema).optional(),
  textAnswers: z.lazy(() => MaintenanceAnswerTextListRelationFilterObjectSchema).optional(),
  dateAnswers: z.lazy(() => MaintenanceAnswerDateListRelationFilterObjectSchema).optional()
}).strict();
